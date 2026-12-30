import { colors, dist, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, line, pop, red } from '../art.ts'
import { view } from '../three/index.ts'
import type { FlyingFruit, FruitKind } from '../three/manav.ts'

// 3D Flying Fruit Slicer (Karpuz Kes!) at an Istanbul Neighborhood Manav!
export const karpuz: Factory = (rng, hard, fx) => {
  const scores = [0, 0, 0, 0]
  const fruits: FlyingFruit[] = []
  const blade: { x: number; y: number; age: number }[] = []
  let t = 0,
    nextId = 1,
    spawnClock = 0.25,
    swiping = false,
    lastX = 0,
    lastY = 0,
    swipeHits = 0,
    slicedCount = 0

  const botClocks = [0, 1.05 + rng() * 0.4, 1.15 + rng() * 0.4, 1.25 + rng() * 0.4]

  function spawnWave() {
    const count = 2 + (rng() < 0.55 ? 1 : 0)
    for (let i = 0; i < count; i++) {
      if (fruits.length >= 12) break
      const roll = rng()
      const kind: FruitKind =
        roll < (hard ? 0.22 : 0.16) ? 'bomba' : roll < 0.34 ? 'altin' : roll < 0.68 ? 'karpuz' : 'kavun'
      const x = 68 + rng() * 254
      fruits.push({
        id: nextId++,
        kind,
        x,
        y: 590,
        vx: (195 - x) * (0.45 + rng() * 0.45) + (rng() - 0.5) * 60,
        vy: -(525 + rng() * 115),
        rot: rng() * 6,
        sliced: false,
        sliceAge: 0,
      })
    }
  }

  function trySlice(x: number, y: number) {
    for (const f of fruits) {
      if (f.sliced) continue
      if (dist(f.x - x, f.y - y) < 44) {
        f.sliced = true
        f.sliceAge = 0
        if (f.kind === 'bomba') {
          scores[0] = Math.max(0, scores[0] - 3)
          fx.sound('hit')
          fx.shake(7)
          fx.burst(f.x, f.y, red, 14)
          fx.say(195, 290, 'BOMBA! -3', red)
        } else {
          slicedCount++
          swipeHits++
          const pts = f.kind === 'altin' ? 4 : 2
          scores[0] += pts
          fx.sound(pts > 2 ? 'win' : 'goal')
          fx.burst(f.x, f.y, f.kind === 'altin' ? gold : '#ff5468', pts > 2 ? 14 : 9)
          if (swipeHits >= 2) {
            scores[0] += 2
            fx.say(195, 270, 'KOMBO ×' + swipeHits + '! +2', gold)
          } else {
            fx.say(f.x, f.y - 24, f.kind === 'altin' ? 'ALTIN NAR! +4' : '+2', gold)
          }
        }
      }
    }
  }

  return {
    duration: 15,
    press(x, y) {
      swiping = true
      swipeHits = 0
      lastX = x
      lastY = y
      blade.push({ x, y, age: 0 })
      trySlice(x, y)
    },
    move(x, y) {
      if (!swiping) return
      // Interpolate along fast swipes so no fruit is ever skipped!
      const steps = Math.max(1, Math.ceil(dist(x - lastX, y - lastY) / 18))
      for (let s = 1; s <= steps; s++) {
        const px = lastX + ((x - lastX) * s) / steps
        const py = lastY + ((y - lastY) * s) / steps
        trySlice(px, py)
      }
      lastX = x
      lastY = y
      blade.push({ x, y, age: 0 })
      if (blade.length > 14) blade.shift()
    },
    release() {
      swiping = false
      swipeHits = 0
    },
    update(dt) {
      t += dt
      spawnClock -= dt
      if (spawnClock <= 0) {
        spawnWave()
        spawnClock = (hard ? 1.05 : 1.25) + rng() * 0.35
      }

      for (let i = blade.length - 1; i >= 0; i--) {
        blade[i].age += dt
        if (blade[i].age > 0.16) blade.splice(i, 1)
      }

      for (let i = fruits.length - 1; i >= 0; i--) {
        const f = fruits[i]
        f.x += f.vx * dt
        f.y += f.vy * dt
        f.vy += 580 * dt
        f.rot += dt * 3.2
        if (f.sliced) f.sliceAge += dt
        if (f.y > 660 || (f.sliced && f.sliceAge > 0.45)) fruits.splice(i, 1)
      }

      for (let b = 1; b < 4; b++) {
        botClocks[b] -= dt
        if (botClocks[b] <= 0) {
          scores[b] += rng() < (hard ? 0.85 : 0.72) ? 2 : 0
          botClocks[b] = (hard ? 0.95 : 1.2) + rng() * 0.5
        }
      }
    },
    draw(c) {
      view.drawManav(c, { time: t, fruits })

      // Glowing golden katana swipe ribbon!
      if (blade.length >= 2) {
        const pts: number[] = []
        for (const p of blade) pts.push(p.x, p.y)
        line(c, pts, gold, 9)
        line(c, pts, cream, 4)
      }

      box(c, 22, 74, 346, 44, ink, 14)
      label(c, 'MEYVELERİ KAYDIRARAK KES (+2/+4) • BOMBA -3!', 195, 96, 12.5, gold, 0)
      pop(c, 'Parmağını ekrandan hızla kaydır!', 195, 552, 18, cream)

      colors.forEach((_, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i ? cream : gold, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + scores[i], x + 17, 623, 21, ink, 0)
      })
    },
    finish() {
      return {
        scores,
        unit: 'puan',
        message: slicedCount
          ? 'Manavda ' + slicedCount + ' meyve doğrayıp ' + scores[0] + ' puan topladın!'
          : 'Meyveler havadan uçtu gitti!',
      }
    },
  }
}
