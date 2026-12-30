import { clamp, colors, names, type Factory } from '../engine.ts'
import { box, cream, ink, gold, red, line, oval, pop, label, face, star } from '../art.ts'
import { view } from '../three/index.ts'
type Shot = { x: number; curve: number; speed: number }
export function curve(shot: Shot, f: number) {
  return 195 + (shot.x - 195) * f + shot.curve * 4 * f * (1 - f)
}
export const football: Factory = (rng, hard, fx) => {
  const shots: Shot[][] = colors.map(() =>
    [0, 1].map(() => ({ x: 68 + rng() * 254, curve: rng() * 152 - 76, speed: 0.69 + rng() * 0.34 })),
  )
  const keeper = colors.map(() => [0, 1].map(() => 52 + rng() * 286))
  const scores = [0, 0, 0, 0],
    turn = 3.5
  let local = 0,
    t = 0,
    n = 0,
    kx = keeper[1][0],
    sent = -1,
    scored = false,
    save = false,
    goals = 0,
    saves = 0,
    start = 0
  let defended = false
  let trace: { x: number; y: number }[] = []
  const defend = () => n >= 2
  const enemy = () => (n === 2 ? 3 : 2)
  function resolve() {
    const j = n % 2
    // Resolve each shot exactly once. The two shots aimed at the player wait for keeper mode.
    for (let from = 0; from < 4; from++) {
      const to = (from + j + 1) % 4
      if ((to === 0) !== defend() || (!from && sent < 0)) continue
      const s = shots[from][j]
      const stopX = to === 0 || from === 0 ? kx : keeper[to][j] + s.curve * 0.22
      const stopped =
        (to !== 0 || defended) && Math.abs(s.x - stopX) < (to === 0 ? (hard ? 36 : 48) : hard ? 69 : 55)
      if (stopped) scores[to]++
      else scores[from]++
      if (to === 0 || from === 0) {
        save = stopped
        if (!defend() && !stopped) goals++
        if (defend() && stopped) saves++
        const success = defend() === stopped
        fx.sound(success ? 'goal' : 'hit')
        fx.burst(s.x, 220, success ? gold : red)
        fx.say(195, 337, stopped ? 'Kurtardı!' : 'GOOOL!', success ? gold : cream)
      }
    }
    scored = true
  }
  return {
    duration: turn * 4,
    press(x, y) {
      if (defend() || sent >= 0 || local > 2.25 || y < 350) return
      start = t
      trace = [{ x, y }]
    },
    move(x, y) {
      if (trace.length) trace.push({ x, y })
    },
    release(x, y) {
      if (!trace.length) return
      const first = trace[0],
        dy = first.y - y
      if (dy >= 55 && local <= 2.25) {
        const mid = trace[Math.floor(trace.length / 2)],
          s = shots[0][n]
        s.x = clamp(195 + (x - first.x) * 1.22, 55, 335)
        s.curve = clamp(mid.x - (first.x + x) / 2, -96, 96)
        s.speed = clamp(0.62 + (t - start) * 0.42, 0.62, 1.03)
        sent = local
        fx.sound('jump')
      }
      trace = []
    },
    update(dt, input) {
      t += dt
      local = t - n * turn
      if (local >= turn && n < 3) {
        n++
        local = t - n * turn
        sent = defend() ? 1.28 : -1
        scored = false
        trace = []
        kx = defend() ? 195 : keeper[n + 1][n]
        defended = false
      }
      if (!scored && defend() && input.down) {
        defended = true
        kx += clamp(clamp(input.x, 39, 351) - kx, -dt * 620, dt * 620)
      }
      if (!scored && !defend() && sent >= 0 && local - sent > 0.24) {
        const shot = shots[0][n]
        const reading = clamp(shot.x + shot.curve * 0.67, 39, 351)
        const speed = hard ? 198 : 139
        kx += clamp(reading - kx, -dt * speed, dt * speed)
      }
      const s = shots[defend() ? enemy() : 0][n % 2]
      if (!scored && ((sent >= 0 && local >= sent + s.speed) || local > 3.3)) resolve()
    },
    draw(c) {
      const id = defend() ? enemy() : 0
      const s = shots[id][n % 2]
      const f = sent < 0 ? 0 : clamp((local - sent) / s.speed, 0, 1)
      const x = curve(s, f),
        y = 496 - 279 * f - 64 * Math.sin(Math.PI * f)
      const visible = !scored || sent >= 0
      const ballY = scored && save ? 246 : y
      view.drawStadium(c, {
        time: t,
        keeper: defend() ? 0 : n + 1,
        kx,
        x,
        y: ballY,
        progress: f,
        visible,
        scored,
        save,
      })
      box(c, 104, 74, 182, 40, ink, 16)
      label(c, (defend() ? 'KALEDEYİZ' : 'ŞUT ÇEK') + '   ' + ((n % 2) + 1) + '/2', 195, 96, 22, gold)
      if (visible) {
        if (sent >= 0 && f > 0.1 && !scored) {
          for (let i = 4; i >= 1; i--) {
            const g = Math.max(f - i * 0.045, 0)
            oval(c, curve(s, g), 496 - 279 * g - 64 * Math.sin(Math.PI * g), 11 - i, 11 - i, '#ffeb5c94')
          }
        }
        star(c, x, ballY, (25 - 12 * f) * 0.45, '#ffbb13')
      }
      if (trace.length) {
        const end = trace[trace.length - 1],
          mid = trace[Math.floor(trace.length / 2)],
          target = clamp(195 + (end.x - trace[0].x) * 1.22, 55, 335),
          bend = clamp(mid.x - (trace[0].x + end.x) / 2, -96, 96),
          preview = { x: target, curve: bend, speed: 0.8 }
        const pts: number[] = []
        for (let i = 0; i <= 12; i++) {
          const g = i / 12
          pts.push(curve(preview, g), 496 - 279 * g - 64 * Math.sin(Math.PI * g))
        }
        line(c, pts, '#ffefa8bb', 4.5)
        oval(c, target, 211, 20, 20, '#ffdc2933', 4, gold)
      }
      if (scored && sent === -1) pop(c, 'Süre doldu!', 195, 364)
      else if (defend() && !scored && local < sent) pop(c, names[id] + ' vuruyor!', 195, 372, 21)
      box(c, 20, 549, 350, 102, ink, 20)
      face(c, id, 58, 584, 19)
      label(c, defend() ? 'Kaleciyi kaydır' : 'Yukarı doğru kaydır', 220, 583, 19, cream, 0)
      label(c, goals + ' gol   •   ' + saves + ' kurtarış', 195, 620, 17, gold, 0)
      box(c, 41, 639, 308 * (1 - clamp(local / (defend() ? 2.4 : 2.25), 0, 1)), 4, gold, 2)
    },
    finish() {
      return { scores, unit: 'puan', message: goals + ' gol attın, ' + saves + ' şut kurtardın.' }
    },
  }
}
