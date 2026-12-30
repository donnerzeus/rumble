import { clamp, colors, type Factory } from '../engine.ts'
import { box, cream, ink, gold, red, line, oval, poly, pop, label, pad } from '../art.ts'
import { view } from '../three/index.ts'

export type Balance = { pos: number; v: number; fill: number }
export function balance(b: Balance, tilt: number, inertia: number, dt: number) {
  b.v += ((tilt + inertia) * 14 - b.v * 3.9 - b.pos * 3.8) * dt
  b.pos += b.v * dt
  if (Math.abs(b.pos) > 1) {
    b.pos = Math.sign(b.pos)
    b.v *= -0.48
    b.fill = Math.max(0, b.fill - 0.1)
  }
  b.fill = Math.max(0, b.fill - Math.max(0, Math.abs(b.pos + 0.2 * b.v) - 0.61) * dt * 0.81)
}

export const tea: Factory = (rng, hard, fx) => {
  const gusts = [-1, 1, 1, -1, 1, -1, 1, -1, 1, -1].map((sign, i) => ({
    dir: rng() > 0.5 ? sign : -sign,
    at: 1 + i * 1.41,
    force: (0.77 + rng() * 0.27) * (hard ? 1.26 : 1),
  }))
  const trays = Array.from({ length: 4 }, () => ({ pos: 0, v: 0, fill: 1 }))
  let t = 0,
    tilt = 0,
    force = 0,
    parked = -1,
    lost = 0,
    phase = 0
  const b = trays[0],
    bots = [0, 0.23 + rng() * 0.13, 0.31 + rng() * 0.1, 0.35 + rng() * 0.1]
  function push(time: number) {
    let sum = 0
    for (const g of gusts) {
      const f = (time - g.at) / (hard ? 1.03 : 0.89)
      if (f > 0 && f < 1) sum += Math.sin(f * Math.PI) * g.dir * g.force
    }
    return sum
  }
  function autoTray(v: Balance, i: number, time: number, dt: number) {
    const response = clamp(
      -push(time - bots[i]) * 0.76 - v.pos * 0.42 + Math.sin(3 * time + i) * 0.16,
      -1,
      1,
    )
    balance(v, response, push(time), dt)
  }
  return {
    duration: 15,
    press(x, y) {
      if (t >= 6 && t < 9 && y >= 579 && y <= 639 && x > 28 && x < 362 && parked < 0 && b.fill > 0) {
        parked = Math.max(1, Math.round(b.fill * 50))
        fx.sound('goal')
      }
    },
    done: () => parked >= 0 || b.fill === 0,
    update(dt, input) {
      t += dt
      force = push(t)
      const aim = input.down ? clamp((input.x - 195) / 124, -1, 1) : (input.tilt ?? 0)
      tilt += (aim - tilt) * dt * 10
      trays.forEach((v, i) => {
        if (i) autoTray(v, i, t, dt)
        else balance(v, tilt, force, dt)
      })
      if (b.fill < 1 - lost - 0.038) {
        fx.burst(195 + b.pos * 90, 274, '#c55319', 7)
        fx.sound('drop')
        lost = 1 - b.fill
      }
      if (Math.floor(t / 3) > phase) {
        phase++
        fx.sound('step')
      }
    },
    draw(c) {
      const g = gusts.find((g) => g.at + 1 > t)
      const warn = g && g.at - t < 0.59 ? g.dir : 0
      view.drawTeaBus(c, { time: t, tilt, force, pos: b.pos, v: b.v, fill: b.fill, warn })
      box(c, 0, 514, 390, 167, '#102845', 4, 3)
      box(c, 53, 85, 284, 49, ink, 13)
      if (warn) label(c, warn > 0 ? '←  Sola dengele' : 'Sağa dengele  →', 195, 110, 22, gold, 0)
      else label(c, 'Çayı dökme!', 195, 110, 21, cream, 0)
      pop(c, '%' + Math.round(b.fill * 100) + ' dolu', 195, 461, 25, b.fill < 0.4 ? red : gold)
      box(c, 42, 487, 306, 17, ink, 8)
      box(c, 46, 491, 298 * b.fill, 9, gold, 6)
      // Live rival tea-level markers along the fill bar so push-your-luck stop decisions feel tense!
      for (let i = 1; i < 4; i++) {
        oval(c, 46 + 298 * trays[i].fill, 495.5, 4.5, 4.5, colors[i], 1.5, ink)
      }
      const atStop = t >= 6 && t < 9
      c.save()
      if (atStop) {
        c.translate(0, 151)
        c.scale(1, 0.66)
      }
      {
        box(c, 34, 559, 322, 67, '#093153', 18, 2, '#4eaddb')
        line(c, [64, 590, 326, 590], '#cce6eb', 4)
        for (let j = -3; j <= 3; j++) line(c, [195 + j * 40, 582, 195 + j * 40, 598], cream, 2)
        // The green target shows the current counterweight, not the next warning.
        const target = 195 - 124 * clamp(push(t + 0.09), -1, 1)
        box(c, target - 23, 561, 46, 61, '#67e89291', 12, 2, '#90ff97')
        oval(c, 195 + tilt * 124, 590, 16, 16, gold, 3)
        poly(c, [target - 9, 547, target + 9, 547, target, 557], '#76fe8f', 2)
      }
      c.restore()
      if (atStop) pad(c, 195, 609, 332, 'Şimdi in  •  ' + Math.max(1, Math.round(b.fill * 50)) + ' puan')
      label(
        c,
        t < 6
          ? 'Sarı noktayı yeşil alanda tut.'
          : t < 9
            ? 'Devam edersen tam puan şansın var.'
            : 'Son durak yaklaşıyor!',
        195,
        650,
        15,
      )
    },
    finish() {
      // Finish the other trays under the same gusts even when the player exits early.
      const end = trays.map((v) => ({ ...v }))
      for (let future = t + 1 / 120; future <= 15; future += 1 / 120) {
        for (let i = 1; i < 4; i++) autoTray(end[i], i, future, 1 / 120)
      }
      const scores = end.map((v, i) => (i === 0 && parked >= 0 ? parked : Math.round(v.fill * 100)))
      return {
        scores,
        unit: 'puan',
        message:
          parked >= 0
            ? 'İlk durakta çayı kurtardın.'
            : b.fill > 0
              ? 'Son durağa %' + scores[0] + ' çay kaldı.'
              : 'Çaylar döküldü!',
      }
    },
  }
}
