import { clamp, colors, dist, type Factory } from '../engine.ts'
import { box, cream, ink, gold, oval, face, pointer, label, pad, red } from '../art.ts'
import { view } from '../three/index.ts'
export function leap(hold: number) {
  return 70 + Math.min(hold / 0.79, 1) * 184
}
export const roof: Factory = (rng, hard, fx) => {
  const roofs = Array.from({ length: 32 }, (_, i) => ({
    x: i * 183 + (i ? Math.floor(rng() * 46) - 23 : 0),
    y: 355 + (i ? Math.floor(rng() * 76) - 38 : 0),
    w: i === 0 ? 145 : (hard ? 82 : 112) + rng() * 18,
    tent: i % 4 === 2,
    crash: 0,
  }))
  const ps = colors.map((_, id) => ({
    id,
    x: id * 20 - 30,
    y: 355,
    start: id * 20 - 30,
    startY: 355,
    jump: 0,
    range: 0,
    hold: 0,
    delay: id ? 0.7 + rng() : 0,
    fall: 0,
    n: 0,
    best: 0,
    score: 0,
    bonus: 0,
  }))
  let t = 0,
    cam = 0
  function jump(p: (typeof ps)[number]) {
    if (p.jump || p.fall || p.delay > 0) return
    p.start = p.x
    p.startY = p.y
    p.jump = 0.001
    p.range = leap(p.hold)
    p.hold = 0
    if (!p.id) fx.sound('jump')
  }
  function fall(p: (typeof ps)[number]) {
    p.fall = 0.82
    p.jump = 0
    p.hold = 0
    if (!p.id) {
      fx.shake(7)
      fx.sound('drop')
      fx.say(140, p.y - 90, 'Kiremit kaydı!', cream)
    }
  }
  return {
    duration: 15,
    release() {
      jump(ps[0])
    },
    update(dt, input) {
      t += dt
      for (const p of ps) {
        p.delay -= dt
        if (p.fall) {
          p.y += 440 * dt
          p.fall = Math.max(0, p.fall - dt)
          if (!p.fall) {
            p.x = roofs[p.n].x
            p.y = roofs[p.n].y
            p.delay = p.id ? 0.4 : 0
          }
          continue
        }
        if (p.jump) {
          p.jump += dt / 0.59
          const k = Math.min(1, p.jump)
          p.x = p.start + k * p.range
          p.y = p.startY - 115 * 4 * k * (1 - k) + (roofs[p.n + 1].y - p.startY) * k
          if (k >= 1) {
            p.jump = 0
            const a = roofs[p.n + 1]
            if (Math.abs(a.x - p.x) > a.w / 2 + 4 || a.crash > t) {
              fall(p)
              continue
            }
            const other = ps.find((q) => q !== p && !q.jump && !q.fall && q.n === p.n + 1)
            if (a.tent && other) {
              a.crash = t + 0.84
              other.n--
              fall(other)
              fall(p)
              fx.burst(a.x - cam, a.y, red)
              continue
            }
            p.n++
            p.delay = p.id ? 0.48 + rng() * 0.64 : 0
            if (p.n <= p.best) continue
            p.best = p.n
            const bonus = Math.abs(a.x - p.x) < 17
            p.score += bonus ? 3 : 2
            if (bonus) p.bonus++
            if (!p.id) {
              fx.sound('goal')
              fx.burst(p.x - cam, p.y - 20, gold)
              fx.say(180, p.y - 74, bonus ? 'Tam ortaya! +3' : '+2')
            }
          }
        } else if (!p.id) {
          p.hold = input.down ? Math.min(0.79, p.hold + dt) : 0
        } else if (p.delay <= 0) {
          const target = roofs[p.n + 1]
          p.hold = clamp(((target.x - p.x - 70 + (rng() - 0.5) * (hard ? 66 : 123)) / 184) * 0.79, 0, 0.79)
          if (!target.tent || !ps.some((q) => q.n === p.n + 1 || (q.jump && q.n === p.n)) || rng() < 0.0009)
            jump(p)
        }
      }
      cam += (ps[0].x - 91 - cam) * Math.min(1, dt * 9)
    },
    draw(c) {
      const p = ps[0]
      const top = Math.max(...ps.map((q) => q.score))
      const leader = top > 0 ? ps.findIndex((q) => q.score === top) : -1
      view.drawRoofs(c, roofs, ps, cam, t, leader)
      for (const [idx, a] of roofs.entries()) {
        const x = a.x - cam
        if (!a.tent || x < -75 || x > 465) continue
        const occupied = ps.some((q) => q !== p && !q.jump && !q.fall && q.n === idx)
        if (a.crash > t) label(c, 'PAT!', x, a.y, 22)
        else label(c, occupied ? 'DİKKAT!' : 'TENTE', x, a.y + 35, 13, occupied ? '#ff6a54' : cream)
      }
      if (!p.fall && p.y > 245) pointer(c, p.x - cam, p.y - 73)
      if (!p.jump && !p.fall) {
        const a = roofs[p.n + 1],
          x = p.x - cam,
          landX = x + leap(p.hold),
          offset = Math.abs(landX - a.x + cam),
          dotCol = offset < 17 ? gold : offset <= a.w / 2 ? '#79ec44' : cream
        for (let i = 1; i <= 12; i++) {
          const k = i / 12,
            px = x + leap(p.hold) * k,
            py = p.y - 115 * 4 * k * (1 - k) + (a.y - p.y) * k
          oval(
            c,
            px,
            py,
            i === 12 ? (offset < 17 ? 8.5 : 7) : 3,
            i === 12 ? (offset < 17 ? 8.5 : 7) : 3,
            i === 12 ? dotCol : dist(px - a.x + cam, 0) <= a.w / 2 ? '#79ec44' : cream,
            1.5,
          )
        }
      }
      box(c, 19, 82, 352, 58, ink, 18)
      ps.forEach((q) => {
        const x = 52 + q.id * 86
        face(c, q.id, x - 10, 113, 15)
        label(c, String(q.score), x + 17, 113, 17, cream, 0)
      })
      box(c, 55, 534, 280, 20, ink, 10)
      box(c, 59, 538, (272 * p.hold) / 0.79, 12, gold, 6)
      pad(
        c,
        195,
        601,
        302,
        p.jump ? 'Havadasın!' : p.fall ? 'Tekrar dene' : p.hold ? 'Bırak, sıçra!' : 'Basılı tut ve bırak',
        gold,
        p.hold > 0,
      )
    },
    finish() {
      return { scores: ps.map((p) => p.score), unit: 'puan', message: pMessage() }
    },
  }
  function pMessage() {
    return ps[0].best + ' çatı geçtin. ' + ps[0].bonus + ' kez tam ortaya indin.'
  }
}
