import { clamp, colors, refill, solo, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, pad, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

// 2v2 Rhythm-Surge Tug-of-War (Halat Çekme) over an Istanbul Park Fountain!
export const halat: Factory = (rng, hard, fx, { me, seats, names, only } = solo(fx)) => {
  const bot = (id: number) => seats[id] === 'bot'
  const team = (id: number) => (id < 2 ? 0 : 1)
  const side = (id: number) => (team(id) ? -1 : 1)
  const count = (tm: number, kind: boolean) => seats.filter((_, i) => team(i) === tm && bot(i) === kind).length
  const burst = [0, 0],
    taps = [0, 0, 0, 0],
    surges = [0, 0, 0, 0]
  let t = 0,
    ropeZ = 0, // +100 = Cat & Seagull pull Frog & Bunny into the fountain, -100 = the other way round
    wonEarly = false,
    pulsePhase = 0

  const rate = hard ? 4.4 : 3.7
  const surgeWindow = (at = t) => {
    // Sweeping cursor in [0..1]; golden surge zone is [0.36..0.64]!
    const cursor = 0.5 + 0.48 * Math.sin(pulsePhase + (at - t) * rate)
    return { cursor, hot: Math.abs(cursor - 0.5) < 0.16 }
  }
  function splash(winner: number) {
    wonEarly = true
    seats.forEach((_, id) => {
      const own = only(id)
      const won = team(id) === winner
      own.sound(won ? 'win' : 'drop')
      own.shake(7)
      if (won) own.burst(195, 330, '#58ecff', 18)
      own.say(195, 270, won ? 'HAVUZA DÜŞTÜLER!' : 'HAVUZA DÜŞTÜNÜZ!', won ? gold : red)
    })
  }
  const score = (id: number) => Math.max(0, Math.round(100 + ropeZ * side(id)))

  return {
    duration: 14,
    press(_x, y, seat = me, at = t) {
      if (y < 90 || y > 610 || wonEarly) return
      const own = only(seat)
      taps[seat]++
      // Judge the tap by what a remote player saw, with a cap on how far back that can reach
      const { hot } = surgeWindow(clamp(at, t - 0.5, t))
      ropeZ = clamp(ropeZ + (hot ? 14.5 : 4.2) * side(seat), -100, 100)
      burst[team(seat)] = Math.min(1, burst[team(seat)] + (hot ? 0.9 : 0.35))
      if (hot) {
        surges[seat]++
        own.sound('goal')
        own.shake(4)
        own.burst(195, 360, gold, 10)
        own.say(195, 290, 'SÜPER ÇEKİŞ!', gold)
      } else {
        own.sound('step')
      }
      if (ropeZ * side(seat) >= 95) splash(team(seat))
    },
    update(dt) {
      t += dt
      pulsePhase += dt * rate
      for (const i of [0, 1]) burst[i] = Math.max(0, burst[i] - dt * 2.8)
      if (wonEarly) return

      // A bot next to a person pulls gently. A team of only bots tugs steadily, so idle players lose.
      const ally = 13 + Math.sin(t * 5.2) * 3
      const rival = (hard ? 26.5 : 22.5) + Math.sin(t * 4.3 + 1.1) * 4.5 + (rng() - 0.5) * 2
      const pull = (tm: number) => (count(tm, false) ? count(tm, true) * ally : rival)
      ropeZ = clamp(ropeZ + (pull(0) - pull(1)) * dt, -100, 100)
      if (Math.abs(ropeZ) >= 95) splash(ropeZ > 0 ? 0 : 1)
    },
    draw(c) {
      const { cursor, hot } = surgeWindow()
      const ours = team(me)
      const rope = ropeZ * side(me)
      const pullBurst = burst[ours]
      view.drawTug(c, {
        time: t,
        ropeZ: rope,
        pullBurst,
        rivalBurst: burst[1 - ours],
        surgeNow: hot,
        flip: ours === 1,
      })

      // Top team tug-of-war gauge
      box(c, 22, 74, 346, 52, ink, 14)
      const duo = (tm: number) =>
        names
          .filter((_, i) => team(i) === tm)
          .map((n) => (n === 'Sen' ? 'Kedi' : n).slice(0, 9).toLocaleUpperCase('tr'))
          .join(' & ')
      label(c, duo(ours) + '  vs  ' + duo(1 - ours), 195, 92, 12.5, cream, 0)
      box(c, 42, 105, 306, 12, '#22365e', 6)
      const mid = 195 + (rope / 100) * 140
      box(c, 42, 105, Math.max(6, mid - 42), 12, '#ff4d3d', 6)
      box(c, mid, 105, Math.max(6, 348 - mid), 12, '#36c95e', 6)
      box(c, mid - 6, 102, 12, 18, gold, 4, 2)

      // Power Surge timing bar right above the giant ASIL button!
      box(c, 52, 474, 286, 26, ink, 13)
      box(c, 60, 480, 270, 14, '#243a66', 7)
      box(c, 152, 479, 86, 16, '#48e86b', 7)
      box(c, 60 + cursor * 256, 475, 14, 24, hot ? gold : cream, 5, 2.5)
      pop(c, hot ? 'ŞİMDİ ASIL!' : 'YEŞİLDE DOKUN!', 195, 452, 19, hot ? gold : cream)

      pad(c, 195, 540, 246, hot ? 'SÜPER ASIL!' : 'HALATA ASIL!', hot ? '#58f278' : gold, pullBurst > 0.35)

      colors.forEach((_, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, team(i) === ours ? gold : cream, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + score(i), x + 17, 623, 19, ink, 0)
      })
    },
    snapshot: () => ({ n: [ropeZ], c: [t, pulsePhase, ...burst], d: [taps, surges, wonEarly] }),
    apply({ n, c, d }) {
      ropeZ = n[0]
      ;[t, pulsePhase, burst[0], burst[1]] = c
      refill(taps, d[0])
      refill(surges, d[1])
      wonEarly = d[2] as boolean
    },
    own: (seat) => ({ n: [0], c: [2 + team(seat)] }),
    done() {
      return wonEarly
    },
    finish() {
      return {
        scores: seats.map((_, id) => score(id)),
        teams: true,
        unit: 'güç',
        message:
          ropeZ * side(me) > 0
            ? 'Takımın kazandı! ' + surges[me] + ' süper çekişle rakipleri havuza çektin!'
            : taps[me]
              ? 'Rakip takım daha sert asıldı, havuza düştünüz!'
              : 'Halata hiç asılmadın, havuza sürüklendin!',
      }
    },
  }
}
