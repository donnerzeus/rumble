export const W = 390,
  H = 676
export const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x))
export const dist = (x: number, y: number) => Math.hypot(x, y)
export function random(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
export const names = ['Sen', 'Martı', 'Kurbağa', 'Tavşan']
export const colors = ['#ff4639', '#3099ff', '#89d62d', '#ff8fc5']
export type Input = { x: number; y: number; down: boolean; tilt: number | null }
export type Tone = 'click' | 'hit' | 'jump' | 'win' | 'drop' | 'whistle' | 'step' | 'goal'
export type FX = {
  burst: (x: number, y: number, color: string, count?: number) => void
  say: (x: number, y: number, text: string, color?: string) => void
  sound: (event: Tone) => void
  shake: (amount: number) => void
}
/**
 * Everything a client needs to draw one moment of a live match.
 * n: positions and speeds, blended between two snapshots. c: clocks in seconds or 0..1, blended unless they reset.
 * d: discrete values, copied as they are.
 */
export type Snapshot = { n: number[]; c: number[]; d: unknown[] }
/**
 * The parts of a snapshot that a guest may predict for their own seat: indexes into n and c, and per-seat lists in d.
 * `out` is a clock that runs while the player is off the board. Nothing is predicted then.
 */
export type Own = { n?: number[]; c?: number[]; d?: number[]; out?: number }
/** Seat defaults to `me`. `at` is the match time the player was looking at when they touched the screen. */
type Touch = (x: number, y: number, seat?: number, at?: number) => void
export type Match = {
  duration: number
  update: (dt: number, input: Input) => void
  draw: (c: CanvasRenderingContext2D) => void
  press?: Touch
  move?: Touch
  release?: Touch
  snapshot?: () => Snapshot
  apply?: (s: Snapshot) => void
  own?: (seat: number) => Own
  finish: () => { scores: number[]; message: string; unit: string; teams?: boolean }
  done?: () => boolean
}
export type Seat = 'local' | 'remote' | 'bot'
/** `seats` may change during a match: a player who drops out is played by a bot until they return. */
export type Opts = { me: number; seats: Seat[]; names: string[]; only: (seat: number) => FX }
export type Factory = (rng: () => number, hard: boolean, fx: FX, opts?: Opts) => Match
export const mute: FX = { burst() {}, say() {}, sound() {}, shake() {} }
export const solo = (fx: FX): Opts => ({
  me: 0,
  seats: ['local', 'bot', 'bot', 'bot'],
  names,
  only: (seat) => (seat === 0 ? fx : mute),
})
export type Stick = { x: number; y: number; dx: number; dy: number }
export const sticks = (): Stick[] => colors.map(() => ({ x: 0, y: 0, dx: 0, dy: 0 }))
export function grab(s: Stick, x: number, y: number) {
  s.x = x
  s.y = y
  drop(s)
}
export function drag(s: Stick, x: number, y: number) {
  s.dx = x - s.x
  s.dy = y - s.y
}
export function drop(s: Stick) {
  s.dx = s.dy = 0
}
/**
 * Steers a bot the way a person would: it picks a heading, sticks with it for a moment and never aims perfectly.
 * `pause` is the usual time between decisions in seconds, `slip` the widest aiming error in radians.
 */
export function wanderer(rng: () => number, pause: number, slip: number) {
  let left = 0,
    x = 0,
    y = 0
  return (dt: number, aim: () => { x: number; y: number }) => {
    left -= dt
    if (left <= 0) {
      const to = aim()
      const angle = Math.atan2(to.y, to.x) + (rng() - 0.5) * 2 * slip
      x = Math.cos(angle) * 100
      y = Math.sin(angle) * 100
      left = pause * (0.7 + rng() * 0.6)
    }
    return { x, y }
  }
}
export function pack<K extends string>(list: Record<K, number>[], keys: K[]) {
  return list.flatMap((item) => keys.map((k) => item[k]))
}
export function unpack<K extends string>(list: Record<K, number>[], keys: K[], values: number[], from = 0) {
  for (const item of list) for (const k of keys) item[k] = values[from++] as (typeof item)[K]
  return from
}
export const span = (from: number, length: number) => Array.from({ length }, (_, i) => from + i)
export function refill<T>(list: T[], values: unknown) {
  list.splice(0, list.length, ...(values as T[]))
}
export function awards(scores: number[], teams = false) {
  const best = Math.max(...scores)
  return scores.map((score) => (score === best && best > 0 ? (teams ? 4 : 2) : score > 0 && !teams ? 1 : 0))
}
export function standings(scores: number[], wins: number[]) {
  return scores.map((_, i) => i).sort((a, b) => scores[b] - scores[a] || wins[b] - wins[a])
}
export function champions(scores: number[], wins: number[]) {
  const order = standings(scores, wins)
  const first = order[0]
  return order.filter((id) => scores[id] === scores[first] && wins[id] === wins[first])
}
export function shuffle<T>(items: T[], rng: () => number) {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[j], a[i]] = [a[i], a[j]]
  }
  return a
}
