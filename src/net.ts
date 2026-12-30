import type { Snapshot } from './engine.ts'

// Room protocol client. The full message list is at the top of server/worker.js.
export type Player = { seat: number; name: string; online: boolean }
export type Page = 'lobby' | 'ready' | 'result' | 'final'
/** What the whole room is looking at. Only the host changes it, and the server replays it to newcomers. */
export type Plan = {
  t: 'lobby'
  page: Page
  cup: boolean
  hard: boolean
  order: number[]
  stage: number
  totals: number[]
  wins: number[]
}
/** `seed` also identifies the round, so late messages from an earlier one can be ignored. */
export type Start = {
  t: 'start'
  game: number
  seed: number
  hard: boolean
  humans: boolean[]
  names: string[]
  at: number
}
export type End = {
  t: 'end'
  cancel?: boolean
  scores: number[]
  stars: number[]
  totals: number[]
  wins: number[]
  unit: string
}
export type Cue = [event: 'burst' | 'say' | 'sound' | 'shake', seat: number, ...args: unknown[]]
/** `x` is the match time in seconds, `a` the last touch (`q`) applied for each seat. The server reserves `s` for the sender's seat. */
export type State = Snapshot & { t: 'state'; seed: number; x: number; a: number[]; e: Cue[] }
export type Touch = 'down' | 'move' | 'up' | 'cancel'
export type Play =
  | { t: 'input'; k: Touch; x: number; y: number; at: number; q: number }
  | { t: 'input'; k: 'ready' }
  | { t: 'input'; k: 'score'; seed: number; score: number }
type Welcome = {
  t: 'welcome'
  you: number
  host: number
  players: Player[]
  lobby: Plan | null
  game: Start | null
  last: End | null
}
export type Incoming =
  | Welcome
  | { t: 'players'; host: number; players: Player[] }
  | { t: 'error'; code: string; message: string }
  | Plan
  | Start
  | End
  | State
  | (Play & { s: number })
type Outgoing =
  | Plan
  | Omit<Start, 'at'>
  | End
  | { t: 'end'; cancel: true }
  | State
  | Play
  | { t: 'kick'; seat: number }

function stored(key: string, make: () => string) {
  try {
    const value = localStorage.getItem(key) ?? make()
    localStorage.setItem(key, value)
    return value
  } catch {
    return make()
  }
}
/** Another phone wrote these, and they end up in markup, so only numbers may pass. */
function numbers<T extends Plan | End>(msg: T): T {
  const clean = { ...msg } as Record<string, unknown>
  for (const key of ['order', 'totals', 'wins', 'scores', 'stars'])
    if (Array.isArray(clean[key])) clean[key] = (clean[key] as unknown[]).map(Number)
  if ('stage' in clean) clean.stage = Number(clean.stage)
  return clean as T
}
const pid = stored('rumble.pid', () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join(''),
)
const api = (path: string) => new URL(path, new URL('.', location.href))

export async function createRoom(): Promise<string> {
  const res = await fetch(api('api/oda'), { method: 'POST' })
  if (!res.ok) throw new Error('room ' + res.status)
  return ((await res.json()) as { code: string }).code
}
export async function roomExists(code: string) {
  const res = await fetch(api('api/oda/' + code))
  return res.ok && ((await res.json()) as { players: number }).players > 0
}

export type Connection = ReturnType<typeof connect>
export function connect(
  code: string,
  name: string,
  on: { message: (m: Incoming) => void; online: (ok: boolean) => void; removed: (why: string) => void },
) {
  const url = api('ws/' + code)
  url.protocol = url.protocol.replace('http', 'ws')
  let ws: WebSocket,
    left = false,
    heard = 0,
    offset = 0,
    best = Infinity
  function ping() {
    if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ t: 'ping', c: performance.now() }))
  }
  function open() {
    if (left) return
    heard = performance.now()
    const socket = (ws = new WebSocket(url))
    socket.onopen = () => {
      socket.send(JSON.stringify({ t: 'hello', pid, name }))
      for (let i = 0; i < 5; i++) setTimeout(ping, i * 150)
    }
    socket.onmessage = (e) => {
      if (socket !== ws) return
      heard = performance.now()
      const msg = JSON.parse(e.data as string) as Incoming | { t: 'pong'; c: number; s: number }
      if (msg.t !== 'pong') {
        if (msg.t === 'welcome') on.online(true)
        on.message(msg.t === 'lobby' || msg.t === 'end' ? numbers(msg) : msg.t === 'welcome' ? { ...msg, lobby: msg.lobby && numbers(msg.lobby), last: msg.last && numbers(msg.last) } : msg)
        return
      }
      // The quickest round trip gives the best clock. Let the bar rise slowly so drift is corrected.
      const trip = performance.now() - msg.c
      best += 1
      if (trip <= best) {
        best = trip
        offset = msg.s + trip / 2 - Date.now()
      }
    }
    socket.onclose = (e) => {
      if (socket !== ws || left) return
      if (e.code === 4000 || e.code === 4001) {
        leave()
        on.removed(e.code === 4001 ? 'Oda sahibi seni odadan çıkardı.' : 'Oda başka bir sekmede açıldı.')
        return
      }
      on.online(false)
      setTimeout(open, 900)
    }
  }
  const beat = setInterval(() => {
    if (performance.now() - heard > 11000 && ws.readyState !== WebSocket.CONNECTING) {
      // A phone that slept or changed networks may never see a close event for the dead socket
      const dead = ws
      open()
      dead.close()
      on.online(false)
    } else ping()
  }, 3500)
  function leave() {
    left = true
    clearInterval(beat)
    ws.close()
  }
  open()
  return {
    leave,
    now: () => Date.now() + offset,
    /** Round trip to the server in seconds. */
    trip: () => (Number.isFinite(best) ? best : 100) / 1000,
    send(msg: Outgoing) {
      if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg))
    },
  }
}
