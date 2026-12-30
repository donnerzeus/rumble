import { clamp, type Factory } from '../engine.ts'
import { box, cream, ink, gold, red, line, oval, pop, label, face, pad } from '../art.ts'
import { view } from '../three/index.ts'

export const leg = 850
type Bus = { x: number; v: number; d: number; stop: number; hits: number; flash: number; crossed: number }

export const race: Factory = (rng, hard, fx) => {
  const phase = rng() * 6
  const buses: Bus[] = [0, 1].map((_, i) => ({
    x: i ? 234 : 157,
    v: 0,
    d: 0,
    stop: 0,
    hits: 0,
    flash: 0,
    crossed: 0,
  }))
  const crossings = [leg + 309, leg + 568]
  const us = buses[0],
    other = buses[1]
  const route = Array.from({ length: 9 }, (_, i) => ({
    d: leg * Math.floor(i / 3) + 190 + (i % 3) * 240,
    dir: rng() > 0.5 ? 1 : -1,
  }))
  let t = 0,
    gas = false,
    brake = false,
    penalty = 0,
    boost = 0
  const steering = () => us.crossed !== 1
  function road(d: number) {
    return 195 + Math.sin(d * 0.014 + phase) * 39 + Math.sin(d * 0.024) * 17
  }
  function hazard(b: Bus) {
    return route.find((o) => o.d > b.d - 12)
  }
  function safe(b: Bus) {
    const o = hazard(b)
    return road(b.d + 14) + (o && o.d - b.d < 101 ? -o.dir * 44 : 0)
  }
  function drive(b: Bus, index: number, dt: number, ctrl: number | null, pedal: number | null) {
    if (b.stop > 0 || b.crossed >= 3) {
      b.stop -= dt
      return
    }
    b.flash -= dt
    const steer = ctrl ?? safe(b)
    const factor = index ? (hard ? 3.7 : 2.9) : 5
    b.x += clamp((steer - b.x) * dt * factor, -210 * dt, 210 * dt)
    const center = road(b.d)
    const off = Math.abs(center - b.x) > 86
    const limit = index ? (hard ? 102 : 93) : 105
    const throttle = pedal ?? (index ? clamp(0.9 + 0.18 * Math.sin(t * 1.75), 0.5, 1) : 1)
    if (index && crossings.some((d) => d > b.d && d - b.d < 36) && b.v > 46) b.v -= dt * 220
    b.v = clamp(b.v + dt * (throttle > 0 ? throttle * 67 : throttle < 0 ? -194 : -42), 0, limit)
    if (off) {
      b.v = Math.min(31, b.v)
      b.x = clamp(b.x, center - 100, center + 100)
    }
    const prev = b.d
    b.d += dt * b.v
    if (!index && crossings.some((d) => prev < d && b.d >= d)) {
      if (b.v > 52) {
        penalty = 1.55
        b.v = 0
        b.hits++
        fx.sound('hit')
        fx.shake(8)
      } else {
        fx.sound('goal')
        fx.say(195, 309, 'Temiz geçiş! +45 m')
        boost = 0.85
        b.d += 45
      }
    }
    for (const o of route)
      if (prev < o.d && b.d >= o.d) {
        if ((b.x - road(o.d)) * o.dir > -5) {
          b.v *= 0.18
          b.flash = 0.46
          b.hits++
          if (!index) {
            fx.shake(8)
            fx.sound('hit')
            fx.say(195, 321, 'Bariyer!', red)
          }
        } else if ((b.x - road(o.d)) * o.dir < -29 && b.v > 56) {
          b.d += 24
          if (!index) {
            boost = 0.72
            fx.say(195, 336, 'Kestirme! +24 m')
            fx.sound('goal')
            const at = view ? view.projectHighway(b.x, 0) : { x: b.x, y: 410 }
            fx.burst(at.x, at.y, gold)
          }
        }
      }
    if (b.d >= (b.crossed + 1) * leg) {
      b.crossed++
      b.d = b.crossed * leg
      b.v = 0
      b.stop = 1.12
      if (!index) {
        fx.sound('whistle')
        const at = view ? view.projectHighway(b.x, 0) : { x: b.x, y: 402 }
        fx.burst(at.x, at.y, cream)
      }
    }
  }
  return {
    duration: 40,
    done: () => us.crossed === 3 || other.crossed === 3,
    update(dt, input) {
      t += dt
      boost = Math.max(0, boost - dt)
      gas = input.down && input.x >= 195
      brake = input.down && !gas
      const turn = steering()
      if (penalty > 0) penalty -= dt
      else
        drive(
          us,
          0,
          dt,
          turn ? (input.down ? input.x : us.x) : null,
          turn ? null : gas ? 1 : brake ? -1 : 0,
        )
      drive(other, 1, dt, null, null)
    },
    draw(c) {
      view.drawHighway(c, {
        time: t,
        us,
        other,
        steering: steering(),
        braking: !steering() && brake,
        boost,
        road,
        route,
        crossings,
        leg,
      })
      if (us.v > 94 || boost > 0.05) {
        c.save()
        c.globalAlpha = boost > 0.05 ? 0.42 : 0.18
        for (let i = 0; i < 6; i++) {
          const sx = i % 2 ? 378 - (i % 3) * 8 : 12 + (i % 3) * 8
          const sy = ((t * 780 + i * 115) % 410) + 85
          line(c, [sx, sy, sx, sy + 46], boost > 0.05 ? gold : cream, boost > 0.05 ? 3.5 : 2.2)
        }
        c.restore()
      }
      box(c, 12, 72, 366, 66, ink, 17)
      for (let i = 0; i < 2; i++) {
        const y = 92 + i * 24
        const fill = (buses[i].d / (leg * 3)) * 210
        box(c, 27, y - 5, 210, 10, '#465069', 5)
        box(c, 27, y - 5, fill, 10, i ? '#4dd6ff' : gold, 5)
        oval(c, 27 + fill, y, 6.5, 6.5, i ? '#4dd6ff' : gold, 2)
        label(c, Math.floor(buses[i].d) + ' m', 284, y, 15, cream, 0)
      }
      const gap = Math.floor(us.d - other.d)
      label(c, (gap >= 0 ? '+' : '') + gap + 'm', 347, 104, 15, gap >= 0 ? '#79f26d' : '#ff816e', 0)
      const a = hazard(us)
      const bump = crossings.find((d) => d > us.d)
      if (us.stop > 0) pop(c, us.crossed + '. durak! Değiş!', 195, 278, 24)
      else if (penalty > 0) pop(c, 'Kasis! +1,5 sn', 195, 270, 25, '#ff8666')
      else if (!steering() && bump && bump - us.d < 125) {
        pop(c, us.v > 52 ? 'FREN!  52 km/sa' : 'Geçiş serbest', 195, 238, 25, us.v > 52 ? '#ff8566' : gold)
      } else if (a && a.d - us.d < 150 && steering()) {
        box(c, 65, 156, 260, 49, cream, 22, 3)
        face(c, 1, 92, 181, 17)
        label(c, a.dir > 0 ? 'Sola kır!  ←' : 'Sağa kır!  →', 212, 181, 19, ink, 0)
      }
      box(c, 0, 511, 390, 165, '#15233c', 0, 3)
      label(c, steering() ? 'Direksiyon sende' : 'Pedallar sende', 195, 538, 21, gold, 0)
      if (steering()) {
        box(c, 23, 567, 344, 52, '#283958', 18, 2, '#56709b')
        line(c, [45, 594, 345, 594], '#6a809e', 3)
        label(c, '‹', 39, 592, 27, cream, 0)
        label(c, '›', 351, 592, 27, cream, 0)
        oval(c, us.x, 594, 21, 21, gold, 3)
        oval(c, us.x, 594, 13, 13, '', 4, ink)
        line(c, [us.x - 12, 594, us.x + 12, 594, us.x, 594, us.x, 606], ink, 3)
      } else {
        box(c, 40, 554, 310, 6, '#465069', 3)
        box(c, 40, 554, us.v * 2.95, 6, us.v > 52 ? '#ff816e' : '#76fe8f', 3)
        line(c, [193, 551, 193, 564], cream, 2)
        pad(c, 104, 593, 162, 'FREN', '#ff675a', brake)
        pad(c, 286, 593, 162, 'GAZ', '#9dea47', gas)
      }
      label(
        c,
        Math.min(3, us.crossed + 1) +
          '. durak   •   ' +
          Math.ceil(us.v) +
          ' km/sa   •   ' +
          us.hits +
          ' çarpma',
        195,
        651,
        15,
        cream,
        0,
      )
    },
    finish() {
      const a = Math.floor(us.d),
        b = Math.floor(other.d)
      return {
        scores: [a, a, b, b],
        unit: 'm',
        teams: true,
        message:
          (a > b ? 'Martı ile kazandınız!' : 'Rakip dolmuş öne geçti.') +
          ' ' +
          us.hits +
          ' kez yavaşladın.',
      }
    },
  }
}
