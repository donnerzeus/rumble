import { colors, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, pad, pop, red } from '../art.ts'
import { view } from '../three/index.ts'
import type { BridgePlank } from '../three/bridge.ts'

const ROWS = 6
const LANES = 4

// 3D Trapdoor Bridge Dash (Kapı Mı, Tuzak Mı?) — Jamboree Path-to-the-Prize / Fall Guys Tip-Toe archetype!
export const kopru: Factory = (rng, hard, fx) => {
  const scores = [0, 0, 0, 0]
  let t = 0,
    stageTime = 0,
    crossings = 0,
    planks: BridgePlank[][] = []

  const players = colors.map((_, id) => ({
    id,
    row: -1,
    lane: id,
    y: 0,
    hop: 0,
    splash: 0,
    botClock: 0.6 + rng() * 0.6,
  }))

  function makeBridge() {
    stageTime = 0
    planks = Array.from({ length: ROWS }, (_, r) => {
      // Pick 2 guaranteed safe planks out of 4 lanes
      const safeIdx = [0, 1, 2, 3]
      for (let i = 3; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1))
        ;[safeIdx[i], safeIdx[j]] = [safeIdx[j], safeIdx[i]]
      }
      const chosen = new Set([safeIdx[0], safeIdx[1]])
      return Array.from({ length: LANES }, (_, l) => ({
        safe: chosen.has(l),
        revealed: false,
        hint: r < 2 && l === safeIdx[0],
        open: 0,
      }))
    })
    players.forEach((p, id) => {
      p.row = -1
      p.lane = id
      p.y = 0
      p.hop = 0
      p.splash = 0
      p.botClock = 0.65 + rng() * 0.55
    })
  }
  makeBridge()

  function stepInto(id: number, lane: number) {
    const p = players[id]
    if (p.splash > 0 || p.hop > 0.15 || p.row >= ROWS) return
    const nextRow = p.row + 1
    p.lane = lane
    p.row = nextRow
    p.hop = 1
    const pl = planks[nextRow][lane]
    pl.revealed = true
    if (pl.safe) {
      scores[id] += 2
      if (id === 0) {
        fx.sound('step')
        fx.burst(55 + lane * 94, 410, '#58f278', 7)
      }
      if (nextRow === ROWS - 1) {
        p.row = ROWS
        scores[id] += 6
        if (id === 0) {
          crossings++
          fx.sound('win')
          fx.burst(195, 220, gold, 18)
          fx.say(195, 260, 'KARŞIYA GEÇTİN! +6', gold)
        }
        makeBridge()
      }
    } else {
      p.splash = 0.85
      if (id === 0) {
        fx.sound('drop')
        fx.shake(6)
        fx.say(195, 300, 'TUZAK KAPAK!', red)
      }
    }
  }

  return {
    duration: 16,
    press(x, y) {
      if (y < 140 || y > 585) return
      const lane = x < 102 ? 0 : x < 195 ? 1 : x < 288 ? 2 : 3
      stepInto(0, lane)
    },
    update(dt) {
      t += dt
      stageTime += dt
      // Fade out initial golden shimmer hints after 1.3s
      if (stageTime > 1.3) {
        for (const row of planks) for (const pl of row) pl.hint = false
      }
      for (const row of planks) {
        for (const pl of row) {
          if (pl.revealed && !pl.safe) pl.open = Math.min(1, pl.open + dt * 4.5)
        }
      }
      for (const p of players) {
        if (p.hop > 0) p.hop = Math.max(0, p.hop - dt * 3.8)
        if (p.splash > 0) {
          p.splash = Math.max(0, p.splash - dt)
          p.y = -48 * Math.sin((1 - p.splash / 0.85) * Math.PI)
          if (p.splash === 0) {
            p.y = 0
            p.row = Math.max(-1, p.row - 1)
          }
          continue
        }
        if (p.id > 0) {
          p.botClock -= dt
          if (p.botClock <= 0) {
            const nextRow = p.row + 1
            if (nextRow < ROWS) {
              const row = planks[nextRow]
              const knownSafe = row.findIndex((pl) => pl.revealed && pl.safe)
              const unrevealed = [0, 1, 2, 3].filter((l) => !row[l].revealed)
              const pick =
                knownSafe >= 0 && rng() < (hard ? 0.92 : 0.78)
                  ? knownSafe
                  : unrevealed.length
                    ? unrevealed[Math.floor(rng() * unrevealed.length)]
                    : Math.floor(rng() * LANES)
              stepInto(p.id, pick)
            }
            p.botClock = (hard ? 0.62 : 0.85) + rng() * 0.45
          }
        }
      }
    },
    draw(c) {
      const top = Math.max(...scores)
      const leader = top > 0 ? scores.indexOf(top) : -1
      view.drawBridge(c, { time: t, planks, players, leader })

      box(c, 22, 74, 346, 44, ink, 14)
      label(c, 'SAĞLAM TAHTAYI SEÇ (+2) • FİNİŞE KOŞ (+6)!', 195, 96, 13.5, gold, 0)

      // 4 crisp lane buttons along bottom matching the 4 bridge columns!
      const labels = ['1', '2', '3', '4']
      for (let l = 0; l < 4; l++) {
        const bx = 54 + l * 94
        const nextRow = Math.min(ROWS - 1, players[0].row + 1)
        const pl = planks[nextRow]?.[l]
        const col = pl?.revealed ? (pl.safe ? '#58f278' : '#ff6b5c') : pl?.hint ? gold : cream
        pad(c, bx, 540, 82, labels[l], col, players[0].lane === l && players[0].hop > 0.2)
      }
      pop(c, players[0].splash > 0 ? 'Suya düştün! Tekrar dene!' : 'Sıradaki şeride dokun!', 195, 490, 18, cream)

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
        message: crossings
          ? 'Boğaz köprüsünü ' + crossings + ' kez geçip ' + scores[0] + ' puan topladın!'
          : 'Köprüde ' + scores[0] + ' puanlık ilerleme kaydettin.',
      }
    },
  }
}
