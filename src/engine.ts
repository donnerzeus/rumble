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
export type Match = {
  duration: number
  update: (dt: number, input: Input) => void
  draw: (c: CanvasRenderingContext2D) => void
  press?: (x: number, y: number) => void
  move?: (x: number, y: number) => void
  release?: (x: number, y: number) => void
  finish: () => { scores: number[]; message: string; unit: string; teams?: boolean }
  done?: () => boolean
}
export type Factory = (rng: () => number, hard: boolean, fx: FX) => Match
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
