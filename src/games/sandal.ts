import { colors, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, pad, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

// Alternating Left/Right Oar Boat Race (Sandal Yarışı) on Istanbul's Golden Horn (Haliç)!
export const sandal: Factory = (rng, hard, fx) => {
  const targetDist = 360
  const racers = colors.map((_, id) => ({
    id,
    dist: 0,
    speed: 0,
    leftAnim: 0,
    rightAnim: 0,
    botClock: 0.25 + rng() * 0.2,
    botSide: 0,
  }))
  let t = 0,
    nextSide: 0 | 1 = 0, // 0 = Left oar, 1 = Right oar
    combo = 0,
    finished = false

  function stroke(id: number, side: 0 | 1, good: boolean) {
    const r = racers[id]
    if (side === 0) r.leftAnim = 1
    else r.rightAnim = 1
    if (good) {
      const boost = id === 0 ? 32 + Math.min(16, combo * 2.2) : hard ? 33 : 27
      r.speed = Math.min(92, r.speed + boost)
    } else {
      r.speed = Math.max(8, r.speed * 0.55)
    }
  }

  return {
    duration: 14,
    press(x, y) {
      if (y < 140 || y > 605 || finished) return
      const side: 0 | 1 = x < 195 ? 0 : 1
      if (side === nextSide) {
        combo++
        nextSide = side === 0 ? 1 : 0
        stroke(0, side, true)
        fx.sound(combo % 6 === 0 ? 'goal' : 'step')
        if (combo > 0 && combo % 6 === 0) {
          fx.burst(side === 0 ? 105 : 285, 420, '#58ecff', 10)
          fx.say(195, 290, 'TURBO KÜREK ×' + combo + '!', gold)
        }
      } else {
        combo = 0
        stroke(0, side, false)
        fx.sound('drop')
        fx.shake(3)
        fx.say(195, 290, 'SIRA DİĞER KÜREKTE!', red)
      }
    },
    update(dt) {
      t += dt
      for (const r of racers) {
        r.leftAnim = Math.max(0, r.leftAnim - dt * 4.2)
        r.rightAnim = Math.max(0, r.rightAnim - dt * 4.2)
        if (r.id > 0 && !finished) {
          r.botClock -= dt
          if (r.botClock <= 0) {
            r.botSide = 1 - r.botSide
            stroke(r.id, r.botSide as 0 | 1, rng() < (hard ? 0.94 : 0.85))
            r.botClock = (hard ? 0.25 : 0.32) + rng() * 0.14
          }
        }
        r.speed *= Math.exp(-1.75 * dt)
        r.dist = Math.min(targetDist, r.dist + r.speed * dt)
        if (r.dist >= targetDist && !finished) {
          finished = true
          fx.sound(r.id === 0 ? 'win' : 'whistle')
          if (r.id === 0) {
            fx.burst(195, 240, gold, 18)
            fx.say(195, 260, 'FİNİŞE ULAŞTIN!', gold)
          }
        }
      }
    },
    draw(c) {
      const dists = racers.map((r) => Math.round(r.dist))
      const top = Math.max(...dists)
      const leader = top > 0 ? dists.indexOf(top) : -1
      view.drawRowing(c, { time: t, racers, targetDist, leader })

      box(c, 22, 74, 346, 52, ink, 14)
      label(c, 'SOL ↔ SAĞ SIRAYLA KÜREK ÇEK!', 195, 92, 14.5, gold, 0)
      box(c, 42, 106, 306, 10, '#22365e', 5)
      box(c, 42, 106, Math.max(6, (racers[0].dist / targetDist) * 306), 10, '#48e86b', 5)

      pad(c, 102, 540, 158, 'SOL KÜREK', nextSide === 0 ? gold : cream, racers[0].leftAnim > 0.35)
      pad(c, 288, 540, 158, 'SAĞ KÜREK', nextSide === 1 ? gold : cream, racers[0].rightAnim > 0.35)
      if (combo >= 4) pop(c, 'RİTİM ×' + combo + '!', 195, 482, 20, gold)

      colors.forEach((_, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i ? cream : gold, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, dists[i] + 'm', x + 18, 623, 17, ink, 0)
      })
    },
    done() {
      return finished
    },
    finish() {
      const scores = racers.map((r) => Math.round(r.dist))
      return {
        scores,
        unit: 'm',
        message:
          scores[0] >= targetDist
            ? 'Haliç’te ' + targetDist + ' metreyi birinci bitirdin!'
            : 'Sandalınla ' + scores[0] + ' metre kürek çektin.',
      }
    },
  }
}
