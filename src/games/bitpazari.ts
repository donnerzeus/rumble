import { colors, type Factory } from '../engine.ts'
import { box, cream, gold, ink, label, pad, pop, red, face } from '../art.ts'
import { view } from '../three/index.ts'

export const bitpazari: Factory = (rng, hard, fx) => {
  const rounds = 3,
    len = 4
  const scores = [0, 0, 0, 0]
  let t = 0,
    round = -1,
    local = 0,
    pot = 0,
    banked = false,
    busted = false,
    tumble = 0,
    cheer = 0,
    traps: boolean[] = [false, false, false],
    states: ('closed' | 'star' | 'glove')[] = ['closed', 'closed', 'closed']

  let botPlans: { at: number; bot: number; gain: number }[] = []

  function setupRound() {
    round++
    // Bank any remaining pot from previous round if not busted
    if (pot > 0 && !banked && !busted) scores[0] += pot
    pot = 0
    banked = false
    busted = false
    states = ['closed', 'closed', 'closed']
    const trapIdx = Math.floor(rng() * 3)
    traps = [0, 1, 2].map((i) => i === trapIdx)
    if (hard && round === 2) {
      const second = (trapIdx + 1 + Math.floor(rng() * 2)) % 3
      traps[second] = true
    }
    botPlans = [1, 2, 3].map((bot) => {
      const safe = rng() < (hard ? 0.78 : 0.68)
      const double = safe && rng() < 0.45
      return {
        bot,
        at: 1.1 + rng() * 2.1,
        gain: double ? 4 : safe ? 2 : 0,
      }
    })
  }
  setupRound()

  function cashOut() {
    if (pot <= 0 || banked || busted) return
    scores[0] += pot
    banked = true
    cheer = 1
    fx.sound('win')
    fx.burst(195, 340, gold, 14)
    fx.say(195, 290, '+' + pot + ' CEBE GİRDİ!', gold)
    pot = 0
  }

  return {
    duration: rounds * len,
    press(x, y) {
      if (banked || busted) return
      // Cash out button at bottom (y: 506..564)
      if (pot > 0 && y >= 502 && y <= 574 && x >= 32 && x <= 358) {
        cashOut()
        return
      }
      // 3 crate hit zones across mid-screen
      if (y < 190 || y > 475) return
      const idx = x < 135 ? 0 : x < 255 ? 1 : 2
      if (states[idx] !== 'closed') return
      if (traps[idx]) {
        states[idx] = 'glove'
        busted = true
        pot = 0
        tumble = 1
        fx.shake(8)
        fx.sound('hit')
        fx.burst(75 + idx * 120, 320, red, 12)
        fx.say(195, 275, 'YAYLI ELDİVEN!', red)
      } else {
        states[idx] = 'star'
        pot = pot === 0 ? 2 : pot * 2
        cheer = 1
        fx.sound('goal')
        fx.burst(75 + idx * 120, 315, gold, 10)
        fx.say(75 + idx * 120, 270, pot === 2 ? '+2 YILDIZ!' : 'İKİYE KATLANDI! (' + pot + ')', gold)
        // If all safe crates are opened, bank automatically!
        if (!states.some((s, i) => s === 'closed' && !traps[i])) {
          scores[0] += pot
          banked = true
          pot = 0
        }
      }
    },
    update(dt) {
      t += dt
      local = t % len
      if (tumble > 0) tumble = Math.max(0, tumble - dt * 1.4)
      if (cheer > 0) cheer = Math.max(0, cheer - dt * 2.2)
      if (Math.floor(t / len) > round && round < rounds - 1) setupRound()
      for (const bp of botPlans) {
        if (local >= bp.at) {
          scores[bp.bot] += bp.gain
          bp.at = Infinity
        }
      }
    },
    draw(c) {
      view.drawFleaMarket(c, { time: t, states, pot, tumble, cheer })

      box(c, 26, 76, 338, 52, ink, 14)
      label(c, 'TUR ' + (round + 1) + '/3  •  ' + (hard && round === 2 ? '2 TUZAK!' : '1 TUZAK'), 195, 95, 14, cream, 0)
      label(
        c,
        busted
          ? 'Boks eldiveni çıktı!'
          : banked
            ? 'Puanlar güvende!'
            : pot > 0
              ? 'Elinde ' + pot + ' puan: Al ya da katla!'
              : 'Bir sandığa dokun!',
        195,
        114,
        17,
        busted ? '#ff8566' : gold,
        0,
      )

      // Clean crate "?" badges floating ABOVE the 3 crate lids so Cat's face is 100% unobstructed!
      for (let i = 0; i < 3; i++) {
        if (states[i] === 'closed' && !banked && !busted) {
          const cx = 82 + i * 113
          box(c, cx - 22, 232, 44, 28, '#101d36dd', 10, 2, gold)
          label(c, '?', cx, 247, 18, gold, 0)
        }
      }

      if (pot > 0 && !banked && !busted) {
        pad(c, 195, 536, 316, 'CEBE AT  (+' + pot + ' puan)', '#76f056', false)
      } else {
        box(c, 36, 514, 318, 44, '#101d36cc', 14, 2, '#5e88b8')
        label(
          c,
          busted ? 'Sonraki tur geliyor…' : banked ? 'Harika karar!' : 'Sandık seç: +2 veya ×2!',
          195,
          536,
          17,
          cream,
          0,
        )
      }
      box(c, 42, 566, 306 * (1 - local / len), 4, gold, 2)

      if (pot >= 4) pop(c, '×2 RİSK!', 195, 178, 22, gold)

      colors.forEach((_, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i ? cream : gold, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + scores[i], x + 17, 623, 21, ink, 0)
      })
    },
    finish() {
      const finalScores = [...scores]
      if (pot > 0 && !banked && !busted) finalScores[0] += pot
      return {
        scores: finalScores,
        unit: 'puan',
        message: finalScores[0]
          ? 'Bit pazarından ' + finalScores[0] + ' puan kopardın!'
          : 'Yaylı eldiven peşini bırakmadı!',
      }
    },
  }
}
