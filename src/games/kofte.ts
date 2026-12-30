import { colors, type Factory } from '../engine.ts'
import { box, cream, gold, ink, label, oval, pad, pop, red, face } from '../art.ts'
import { view } from '../three/index.ts'

type Cue = { at: number; kind: 'single' | 'double'; silent: boolean; done: boolean; hits: number }

export const kofte: Factory = (rng, hard, fx) => {
  const tempo = hard ? 0.78 : 0.94
  const totalBeats = 14
  const cues: Cue[] = []
  for (let i = 2; i < totalBeats; i++) {
    const isDouble = (i % 3 === 1 && rng() > 0.35) || (hard && i % 4 === 0)
    cues.push({
      at: i * tempo,
      kind: isDouble ? 'double' : 'single',
      silent: i >= totalBeats - 4,
      done: false,
      hits: 0,
    })
  }
  const duration = totalBeats * tempo + 0.8
  const scores = [0, 0, 0, 0]
  const botPlans = [1, 2, 3].flatMap((bot) =>
    cues.map((q) => ({
      bot,
      at: q.at + (rng() - 0.5) * 0.14,
      pts: rng() < (hard ? 0.84 : 0.66) ? (q.kind === 'double' ? 2 : 1) : 0,
    })),
  )

  let t = 0,
    flipAnim = 0,
    plateCount = 0,
    catSteal = 0,
    streak = 0,
    judge: 'none' | 'ok' | 'great' | 'miss' = 'none',
    judgeAge = 1,
    lastTap = -1

  function activeCue() {
    return cues.find((q) => !q.done && Math.abs(q.at - t) <= 0.34)
  }
  function nextCue() {
    return cues.find((q) => !q.done && q.at >= t - 0.34)
  }

  return {
    duration: Math.ceil(duration),
    press() {
      const q = activeCue()
      const doubleTap = t - lastTap < 0.32
      lastTap = t
      if (!q) {
        streak = 0
        catSteal = 1
        judge = 'miss'
        judgeAge = 0
        fx.shake(6)
        fx.sound('hit')
        fx.say(195, 290, 'Kedi kaptı!', red)
        return
      }
      q.hits++
      if (q.kind === 'double' && q.hits === 1 && !doubleTap) {
        flipAnim = 0.01
        fx.sound('step')
        fx.burst(195, 345, '#58f0ff', 5)
        return
      }
      q.done = true
      flipAnim = 0.01
      streak++
      const exact = Math.abs(q.at - t) < 0.13
      const gain = q.kind === 'double' ? 3 : exact ? 2 : 1
      scores[0] += gain
      if (q.kind === 'double' || exact) plateCount++
      judge = exact ? 'great' : 'ok'
      judgeAge = 0
      fx.sound('goal')
      fx.burst(195, 340, exact ? gold : '#79f26d', exact ? 12 : 8)
      fx.say(195, 286, (exact ? 'SÜPER! +' : '+') + gain, exact ? gold : cream)
    },
    update(dt) {
      t += dt
      judgeAge += dt
      if (flipAnim > 0) {
        flipAnim += dt * 3.1
        if (flipAnim >= 1) flipAnim = 0
      }
      if (catSteal > 0) catSteal = Math.max(0, catSteal - dt * 1.6)
      for (const q of cues) {
        if (!q.done && t > q.at + 0.34) {
          q.done = true
          if (q.hits > 0 && q.kind === 'double') {
            scores[0] += 1
            fx.say(195, 290, 'Yarım çevirdin +1', cream)
          } else {
            streak = 0
            catSteal = 1
            judge = 'miss'
            judgeAge = 0
            fx.sound('drop')
          }
        }
      }
      for (const bp of botPlans) {
        if (t >= bp.at) {
          scores[bp.bot] += bp.pts
          bp.at = Infinity
        }
      }
    },
    draw(c) {
      const nq = nextCue()
      const beatPhase = (t % tempo) / tempo
      view.drawGrill(c, {
        time: t,
        beatPhase,
        kind: nq?.kind ?? 'wait',
        silent: !!nq?.silent,
        flipAnim,
        plateCount,
        catSteal,
        judge,
        judgeAge,
      })

      // Top rhythm prompt bar
      box(c, 28, 76, 334, 46, ink, 14)
      const prompt = nq?.silent
        ? 'USTA SUSTU! RİTMİ HATIRLA!'
        : nq?.kind === 'double'
          ? 'ÇİFT DOKUN  •  TABAĞA!'
          : 'TEK DOKUN  •  ÇEVİR!'
      label(c, prompt, 195, 99, 17, nq?.silent ? '#ff8566' : nq?.kind === 'double' ? '#62f0ff' : gold, 0)

      // Horizontal beat timeline bar showing upcoming cues approaching the hit marker!
      box(c, 26, 444, 338, 46, '#101d36dd', 14, 2, '#5e88b8')
      const hitX = 94
      box(c, hitX - 18, 446, 36, 42, '#ffdc2938', 10, 2, gold)
      for (const q of cues) {
        if (q.done) continue
        const dx = (q.at - t) * 145
        const x = hitX + dx
        if (x < 36 || x > 352) continue
        const col = q.silent ? '#ff765c' : q.kind === 'double' ? '#58f0ff' : gold
        oval(c, x, 467, q.kind === 'double' ? 14 : 11, q.kind === 'double' ? 14 : 11, col, 2.5, ink)
        if (q.kind === 'double') label(c, '×2', x, 468, 12, ink, 0)
      }
      if (streak >= 3) pop(c, streak + ' SERİ!', 306, 420, 18, gold)

      // Big tactile rhythm button at bottom
      pad(
        c,
        195,
        542,
        326,
        nq?.kind === 'double' ? 'ÇİFT DOKUN! (TABAĞA)' : 'DOKUN! (ÇEVİR)',
        nq?.kind === 'double' ? '#58f0ff' : gold,
        flipAnim > 0 && flipAnim < 0.35,
      )

      // Score cards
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
        message: plateCount
          ? plateCount + ' tabak köfte servis ettin!'
          : 'Mangalda ' + scores[0] + ' puan topladın.',
      }
    },
  }
}
