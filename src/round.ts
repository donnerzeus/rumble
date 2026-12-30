import { clamp, mute, W, H, type FX, type Input, type Match, type Seat, type Snapshot } from './engine.ts'
import type { Cue, Play, State, Touch } from './net.ts'

/** One running match, whoever simulates it. */
export type Run = {
  elapsed: number
  over: boolean
  step: (dt: number) => void
  touch: (kind: Touch, x: number, y: number) => void
}
const STEP = 1 / 120

function touch(scene: Match, kind: Touch, x: number, y: number, seat?: number, at?: number) {
  if (kind === 'down') scene.press?.(x, y, seat, at)
  else if (kind === 'move') scene.move?.(x, y, seat, at)
  else if (kind === 'up') scene.release?.(x, y, seat, at)
}

/**
 * Simulates on this device. Without a clock the match follows the frames it is given.
 * With one it follows shared time, so a phone that fell behind catches up with the room.
 */
export function localRun(scene: Match, input: Input, clock?: () => number): Run {
  let carry = 0
  return {
    elapsed: 0,
    over: false,
    step(dt) {
      carry = clock ? clock() - this.elapsed : carry + dt
      while (carry >= STEP && !this.over) {
        scene.update(STEP, input)
        carry -= STEP
        this.elapsed += STEP
        this.over = this.elapsed >= scene.duration || !!scene.done?.()
      }
    },
    touch: (kind, x, y) => touch(scene, kind, x, y),
  }
}

/** Plays effects here and queues them for the people who should see them on their own phones. */
export function cues(me: number, seats: Seat[], fx: FX) {
  const queue: Cue[] = []
  const tee = (seat: number, near: FX): FX => ({
    burst: (...a) => (near.burst(...a), void queue.push(['burst', seat, ...a])),
    say: (...a) => (near.say(...a), void queue.push(['say', seat, ...a])),
    sound: (...a) => (near.sound(...a), void queue.push(['sound', seat, ...a])),
    shake: (...a) => (near.shake(...a), void queue.push(['shake', seat, ...a])),
  })
  const own = seats.map((_, seat) => tee(seat, mute))
  return {
    everyone: tee(-1, fx),
    only: (seat: number) => (seat === me ? fx : seats[seat] === 'remote' ? own[seat] : mute),
    take: () => queue.splice(0),
  }
}
export function playCue([event, , ...args]: Cue, fx: FX) {
  // JSON turns an omitted optional argument into null
  const list = args.map((a) => a ?? undefined)
  ;(fx[event] as (...a: unknown[]) => void)(...list)
}

// Rounds down, or 13.9999 seconds alive would score as 14 on a guest's screen
const tidy = (list: number[]) => list.map((v) => Math.floor(v * 1000) / 1000)
export const SEND_EVERY = 0.05

export function hostRun(
  scene: Match,
  input: Input,
  seats: Seat[],
  seed: number,
  take: () => Cue[],
  send: (s: State) => void,
) {
  const base = localRun(scene, input)
  const advance = base.step.bind(base)
  let since = 0
  function publish() {
    const { n, c, d } = scene.snapshot!()
    send({ t: 'state', seed, x: base.elapsed, n: tidy(n), c: tidy(c), d, e: take() })
    since = 0
  }
  return Object.assign(base, {
    step(dt: number) {
      advance(dt)
      since += dt
      if (since >= SEND_EVERY || base.over) publish()
    },
    /** Only seats played remotely are steered from outside. Coordinates are kept on the board. */
    receive(seat: number, m: Play) {
      if (seats[seat] !== 'remote' || m.k === 'ready' || m.k === 'score') return
      if (![m.x, m.y, m.at].every(Number.isFinite)) return
      touch(scene, m.k, clamp(m.x, 0, W), clamp(m.y, 0, H), seat, m.at)
    },
  })
}

const near = (a: number[], b: number[], k: number, jump: number) =>
  a.map((v, i) => (Math.abs(b[i] - v) > jump ? v : v + (b[i] - v) * k))
/** Blends two snapshots. Values that jump (a respawn, a clock that restarts) hold until the next one. */
export function blend(a: Snapshot, b: Snapshot, k: number): Snapshot {
  return { n: near(a.n, b.n, k, 60), c: near(a.c, b.c, k, 0.25), d: a.d }
}

const DELAY = 0.09
export function guestRun(scene: Match, me: number, fx: FX, send: (m: Play) => void) {
  const queue: State[] = []
  let head = -1,
    sinceMove = 1,
    held: { x: number; y: number } | null = null,
    start = { x: 0, y: 0 }
  const emit = (kind: Touch, x: number, y: number) =>
    send({ t: 'input', k: kind, x: Math.round(x), y: Math.round(y), at: Math.max(0, head) })
  const hear = (s: State) => {
    for (const cue of s.e) if (cue[1] < 0 || cue[1] === me) playCue(cue, fx)
  }
  function flush() {
    if (held) emit('move', held.x, held.y)
    held = null
    sinceMove = 0
  }
  const run = {
    elapsed: 0,
    over: false,
    /** Seconds since the host was last heard from. */
    silence: 0,
    step(dt: number) {
      this.silence += dt
      sinceMove += dt
      if (held && sinceMove >= 1 / 30) flush()
      const latest: State | undefined = queue.at(-1)
      if (!latest) return
      const target = latest.x - DELAY
      if (head < 0 || Math.abs(target - head) > 0.5) head = Math.max(target, 0)
      else head = Math.min(latest.x, head + dt * clamp(1 + (target - head) * 3, 0.7, 1.4))
      while (queue.length > 1 && queue[1].x <= head) {
        queue.shift()
        hear(queue[0])
      }
      const [a, b] = queue
      scene.apply!(b ? blend(a, b, clamp((head - a.x) / (b.x - a.x), 0, 1)) : a)
      this.elapsed = head
    },
    touch(kind: Touch, x: number, y: number) {
      // The local copy only moves the thumb-stick drawing. The next snapshot overrides everything else.
      touch(scene, kind, x, y)
      if (kind === 'move') {
        held = { x, y }
        if (sinceMove >= 1 / 30) flush()
        return
      }
      if (kind === 'down') start = { x, y }
      flush()
      // Letting go where the finger landed means "no throw"
      if (kind === 'cancel') emit('move', start.x, start.y)
      emit(kind === 'cancel' ? 'up' : kind, kind === 'cancel' ? start.x : x, kind === 'cancel' ? start.y : y)
    },
    receive(s: State) {
      this.silence = 0
      if (s.x > (queue.at(-1)?.x ?? -1)) {
        if (!queue.length) hear(s)
        queue.push(s)
      }
    },
    /** Jump to the last state so the closing message matches the final scores. */
    settle() {
      for (const s of queue.splice(0).slice(1)) {
        hear(s)
        scene.apply!(s)
      }
    },
  }
  return run
}
