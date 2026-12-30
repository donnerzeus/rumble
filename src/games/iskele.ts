import { colors, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, pad, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

// Secret Boat Bluff (İskele Kapmaca) from Rumble-Mahalle-Kupasi.pdf!
const boatNames = ['Sandal +3', 'Motor +2', 'Vapur +1']
const boatPts = [3, 2, 1]
const boatCaps = [1, 2, 4]

export const iskele: Factory = (rng, hard, fx) => {
  const rounds = 3,
    len = 4.5
  const scores = [0, 0, 0, 0]
  let t = 0,
    round = -1,
    local = 0,
    choices = [-1, 0, 1, 2],
    switched = false,
    resolved = false,
    sunk = [false, false, false],
    botSwitched = false,
    bluffNote = ''

  const bluffs = ['Martı: "Vapura geçiyorum!"', 'Kurbağa: "Sandal benim!"', 'Tavşan: "Ben iniyorum!"']

  function nextRound() {
    round++
    switched = false
    resolved = false
    botSwitched = false
    sunk = [false, false, false]
    bluffNote = bluffs[Math.floor(rng() * bluffs.length)]
    // Bots secretly pick boats weighted toward Sandal/Motor/Vapur
    choices = [
      -1,
      rng() < 0.35 ? 0 : rng() < 0.72 ? 1 : 2,
      rng() < 0.35 ? 0 : rng() < 0.72 ? 1 : 2,
      rng() < 0.35 ? 0 : rng() < 0.72 ? 1 : 2,
    ]
  }
  nextRound()

  function resolveRound() {
    resolved = true
    const counts = [0, 0, 0]
    for (const c of choices) if (c >= 0) counts[c]++
    sunk = [counts[0] > boatCaps[0], counts[1] > boatCaps[1], counts[2] > boatCaps[2]]
    choices.forEach((ch, id) => {
      if (ch < 0) return
      if (sunk[ch]) {
        if (id === 0) {
          fx.shake(7)
          fx.sound('drop')
          fx.say(195, 290, 'TEKNE BATTI!', red)
        }
      } else {
        scores[id] += boatPts[ch]
        if (id === 0) {
          fx.sound('goal')
          fx.burst(80 + ch * 115, 310, gold, 12)
          fx.say(195, 290, '+' + boatPts[ch] + ' PUAN!', gold)
        }
      }
    })
  }

  return {
    duration: Math.ceil(rounds * len),
    press(x, y) {
      if (resolved) return
      const phase = local < 2.1 ? 'pick' : local < 3.4 ? 'switch' : 'sail'
      if (phase === 'sail') return
      if (phase === 'switch' && switched) return
      if (y < 180 || y > 575) return
      const pick = x < 135 ? 0 : x < 255 ? 1 : 2
      if (phase === 'switch' && pick === choices[0]) return
      choices[0] = pick
      if (phase === 'switch') switched = true
      fx.sound('click')
    },
    update(dt) {
      t += dt
      local = t % len
      if (Math.floor(t / len) > round && round < rounds - 1) nextRound()
      // During the reveal/switch window, bots may bluff-switch if their boat is overloaded!
      if (!botSwitched && local >= 2.55) {
        botSwitched = true
        const counts = [0, 0, 0]
        for (const c of choices) if (c >= 0) counts[c]++
        for (let b = 1; b < 4; b++) {
          const cur = choices[b]
          if (counts[cur] > boatCaps[cur] && rng() < (hard ? 0.62 : 0.4)) {
            choices[b] = rng() < 0.55 ? 2 : 1
          }
        }
      }
      if (!resolved && local >= 3.4) resolveRound()
    },
    draw(c) {
      const phase: 'pick' | 'switch' | 'sail' = local < 2.1 ? 'pick' : local < 3.4 ? 'switch' : 'sail'
      const phaseProgress = phase === 'sail' ? (local - 3.4) / (len - 3.4) : 0
      view.drawPier(c, { time: t, phase, phaseProgress, choices, sunk, selected: choices[0] })

      box(c, 22, 74, 346, 52, ink, 14)
      label(c, 'TUR ' + (round + 1) + '/3  •  Sandal max 1  •  Motor max 2', 195, 92, 13, cream, 0)
      label(
        c,
        phase === 'pick'
          ? 'Gizlice tekne seç!'
          : phase === 'switch'
            ? switched
              ? 'Son kararın kilitlendi!'
              : bluffNote
            : sunk[choices[0]]
              ? 'Fazla yolcu! Tekne battı!'
              : 'Vapur kalktı!',
        195,
        112,
        17,
        phase === 'switch' ? '#ff9b66' : gold,
        0,
      )

      // 3 tactile boat choice buttons
      for (let i = 0; i < 3; i++) {
        const bx = 68 + i * 127
        const picked = choices[0] === i
        pad(c, bx, 530, 114, boatNames[i], picked ? gold : cream, picked)
      }
      box(c, 30, 566, 330 * (1 - local / len), 4, gold, 2)

      if (phase === 'switch' && !switched) pop(c, '1 DEĞİŞİKLİK HAKKIN VAR!', 195, 474, 18, gold)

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
        message: scores[0]
          ? 'İskeleden ' + scores[0] + ' puanla açıldın!'
          : 'Seçtiğin tekneler sulara gömüldü!',
      }
    },
  }
}
