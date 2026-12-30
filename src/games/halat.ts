import { clamp, colors, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, pad, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

// 2v2 Rhythm-Surge Tug-of-War (Halat Çekme) over an Istanbul Park Fountain!
export const halat: Factory = (rng, hard, fx) => {
  let t = 0,
    ropeZ = 0, // +100 = Our team (Cat & Seagull) pulls Frog & Bunny into fountain!
    pullBurst = 0,
    taps = 0,
    surges = 0,
    wonEarly = false,
    pulsePhase = 0

  const surgeWindow = () => {
    // Sweeping cursor in [0..1]; golden surge zone is [0.36..0.64]!
    const cursor = 0.5 + 0.48 * Math.sin(pulsePhase)
    return { cursor, hot: Math.abs(cursor - 0.5) < 0.16 }
  }

  return {
    duration: 14,
    press(_x, y) {
      if (y < 90 || y > 610 || wonEarly) return
      taps++
      const { hot } = surgeWindow()
      const power = hot ? 14.5 : 4.2
      ropeZ = clamp(ropeZ + power, -100, 100)
      pullBurst = Math.min(1, pullBurst + (hot ? 0.9 : 0.35))
      if (hot) {
        surges++
        fx.sound('goal')
        fx.shake(4)
        fx.burst(195, 360, gold, 10)
        fx.say(195, 290, 'SÜPER ÇEKİŞ!', gold)
      } else {
        fx.sound('step')
      }
      if (ropeZ >= 95) {
        wonEarly = true
        fx.sound('win')
        fx.shake(7)
        fx.burst(195, 330, '#58ecff', 18)
        fx.say(195, 270, 'HAVUZA DÜŞTÜLER!', gold)
      }
    },
    update(dt) {
      t += dt
      pulsePhase += dt * (hard ? 4.4 : 3.7)
      pullBurst = Math.max(0, pullBurst - dt * 2.8)
      if (wonEarly) return

      // Partner Seagull helps gently, Rival Frog & Bunny tug back steadily (idle player loses!)
      const ally = 13 + Math.sin(t * 5.2) * 3
      const rival = (hard ? 26.5 : 22.5) + Math.sin(t * 4.3 + 1.1) * 4.5 + (rng() - 0.5) * 2
      ropeZ = clamp(ropeZ + (ally - rival) * dt, -100, 100)
      if (ropeZ <= -95) {
        wonEarly = true
        fx.sound('drop')
        fx.shake(7)
        fx.say(195, 270, 'HAVUZA DÜŞTÜNÜZ!', red)
      }
    },
    draw(c) {
      const { cursor, hot } = surgeWindow()
      view.drawTug(c, { time: t, ropeZ, pullBurst, surgeNow: hot })

      // Top team tug-of-war gauge
      box(c, 22, 74, 346, 52, ink, 14)
      label(c, '2’YE 2  •  KEDİ & MARTI  vs  KURBAĞA & TAVŞAN', 195, 92, 12.5, cream, 0)
      box(c, 42, 105, 306, 12, '#22365e', 6)
      const mid = 195 + (ropeZ / 100) * 140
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

      const ourScore = Math.max(0, Math.round(100 + ropeZ))
      const oppScore = Math.max(0, Math.round(100 - ropeZ))
      const vals = [ourScore, ourScore, oppScore, oppScore]
      colors.forEach((_, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i < 2 ? gold : cream, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + vals[i], x + 17, 623, 19, ink, 0)
      })
    },
    done() {
      return wonEarly
    },
    finish() {
      const ourScore = Math.max(0, Math.round(100 + ropeZ))
      const oppScore = Math.max(0, Math.round(100 - ropeZ))
      return {
        scores: [ourScore, ourScore, oppScore, oppScore],
        teams: true,
        unit: 'güç',
        message:
          ourScore > oppScore
            ? 'Takımın kazandı! ' + surges + ' süper çekişle rakipleri havuza çektin!'
            : taps
              ? 'Rakip takım daha sert asıldı, havuza düştünüz!'
              : 'Halata hiç asılmadın, havuza sürüklendin!',
      }
    },
  }
}
