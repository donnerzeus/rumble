import { colors, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, pad, pop, red } from '../art.ts'
import { view } from '../three/index.ts'
import type { StackedScoop } from '../three/icecream.ts'

// Maraş Dondurma Precision Stacker (Dondurma Kulesi) — Jamboree Scoop-to-the-Top archetype!
export const dondurma: Factory = (rng, hard, fx) => {
  const scores = [0, 0, 0, 0]
  const stacks: StackedScoop[][] = [[], [], [], []]
  let t = 0,
    swingPhase = 0,
    swingX = 0,
    nextCol = Math.floor(rng() * 6),
    nextGolden = false,
    combo = 0,
    wobble = 0,
    drops = 0

  const falling = { x: 0, y: 0, vy: 0, col: 0, golden: false, active: false }
  const botClocks = [0, 1.55 + rng() * 0.5, 1.7 + rng() * 0.6, 1.85 + rng() * 0.6]

  function stackTopX(id: number) {
    const s = stacks[id]
    return s.length ? s[s.length - 1].dx : 0
  }

  function dropScoop() {
    if (falling.active) return
    falling.active = true
    falling.x = swingX
    falling.y = 116 + stacks[0].length * 22
    falling.vy = -420
    falling.col = nextCol
    falling.golden = nextGolden
    drops++
    nextCol = (nextCol + 1 + Math.floor(rng() * 5)) % 6
    nextGolden = drops % 4 === 3
    fx.sound('jump')
  }

  return {
    duration: 15,
    press(_x, y) {
      if (y < 90 || y > 610) return
      dropScoop()
    },
    update(dt) {
      t += dt
      const speed = (hard ? 2.85 : 2.3) + Math.min(1.4, stacks[0].length * 0.14)
      swingPhase += dt * speed
      swingX = Math.sin(swingPhase) * 92
      wobble = Math.max(0, wobble - dt * 1.4)

      // Update falling player scoop
      if (falling.active) {
        falling.vy -= 920 * dt
        falling.y += falling.vy * dt
        const landY = 30 + stacks[0].length * 22
        if (falling.y <= landY) {
          falling.active = false
          const targetX = stackTopX(0)
          const off = Math.abs(falling.x - targetX)
          if (off <= 17) {
            combo++
            const pts = (falling.golden ? 5 : 3) + Math.min(2, combo - 1)
            scores[0] += pts
            stacks[0].push({ dx: targetX + (falling.x - targetX) * 0.3, col: falling.col, golden: falling.golden })
            fx.sound('goal')
            fx.burst(195, 340, gold, 14)
            fx.say(195, 290, falling.golden ? 'ALTIN TOP! +' + pts : 'MÜKEMMEL! +' + pts, gold)
          } else if (off <= 40) {
            combo = 0
            const pts = falling.golden ? 3 : 1
            scores[0] += pts
            wobble += 0.9
            stacks[0].push({ dx: targetX + (falling.x - targetX) * 0.52, col: falling.col, golden: falling.golden })
            fx.sound('step')
            fx.burst(195, 340, cream, 7)
            fx.say(195, 290, 'KURTARDIN! +' + pts, cream)
          } else {
            combo = 0
            wobble += 1.4
            fx.sound('drop')
            fx.shake(5)
            fx.say(195, 290, 'KAYDI!', red)
          }
        }
      }

      // Bots build their own visible 3D ice-cream towers in the background!
      for (let b = 1; b < 4; b++) {
        botClocks[b] -= dt
        if (botClocks[b] <= 0) {
          const hit = rng() < (hard ? 0.84 : 0.72)
          if (hit) {
            const perfect = rng() < (hard ? 0.48 : 0.32)
            scores[b] += perfect ? 3 : 1
            stacks[b].push({
              dx: stackTopX(b) + (rng() - 0.5) * (perfect ? 6 : 16),
              col: Math.floor(rng() * 6),
              golden: stacks[b].length % 4 === 3,
            })
          }
          botClocks[b] = (hard ? 1.4 : 1.7) + rng() * 0.65
        }
      }
    },
    draw(c) {
      const topScore = Math.max(...scores)
      const leader = topScore > 0 ? scores.indexOf(topScore) : -1
      view.drawIceCream(c, {
        time: t,
        swingX,
        nextCol,
        nextGolden,
        falling,
        stacks,
        leader,
        wobble,
      })

      // Crisp overhead alignment indicator showing dead-center bullseye!
      const targetX = stackTopX(0)
      const barX = 195 + targetX * 1.15
      const curX = 195 + swingX * 1.15
      box(c, 58, 74, 274, 48, ink, 14)
      label(c, nextGolden ? 'ALTIN TOP (+5)! ORTADA BIRAK!' : 'KÜLAHIN TAM ORTASINDA DOKUN!', 195, 92, 13.5, gold, 0)
      // Mini alignment rail inside banner
      box(c, 85, 105, 220, 10, '#2a3d66', 5)
      box(c, barX - 18, 104, 36, 12, '#45e066', 5)
      box(c, curX - 6, 102, 12, 16, Math.abs(swingX - targetX) <= 17 ? gold : cream, 4, 2)

      pad(c, 195, 542, 232, falling.active ? 'DÜŞÜYOR…' : 'DOKUN! (BIRAK)', nextGolden ? '#58ecff' : gold, falling.active)
      if (combo >= 2) pop(c, 'SERİ ×' + combo + '!', 195, 488, 21, gold)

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
        message: stacks[0].length
          ? stacks[0].length + ' katlı Maraş dondurması dizdin! (' + scores[0] + ' puan)'
          : 'Külah boş kaldı, dondurmalar uçtu!',
      }
    },
  }
}
