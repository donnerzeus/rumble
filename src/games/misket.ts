import { clamp, colors, dist, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, line, oval, poly, pop } from '../art.ts'
import { view } from '../three/index.ts'

// Simultaneous Slingshot Marble Arena (Misket Meydanı) from Rumble-Mahalle-Kupasi.pdf!
export const misket: Factory = (rng, hard, fx) => {
  const rounds = 3,
    len = 4.5,
    cx = 195,
    cy = 340,
    ringR = 144
  const scores = [0, 0, 0, 0]
  const balls = colors.map((_, id) => ({
    id,
    x: cx,
    y: cy,
    vx: 0,
    vy: 0,
    out: false,
    lastHit: -1,
  }))
  let t = 0,
    round = -1,
    local = 0,
    aimX = 0,
    aimY = -90,
    ax = 0,
    ay = 0,
    dragging = false,
    launched = false,
    scoredRound = false,
    playerAimed = false

  function setupRound() {
    round++
    launched = false
    scoredRound = false
    playerAimed = false
    aimX = 0
    aimY = 0
    const starts = [
      [cx, cy + 126],
      [cx + 126, cy],
      [cx, cy - 126],
      [cx - 126, cy],
    ]
    balls.forEach((b, i) => {
      b.x = starts[i][0]
      b.y = starts[i][1]
      b.vx = b.vy = 0
      b.out = false
      b.lastHit = -1
    })
  }
  setupRound()

  function launchAll() {
    launched = true
    fx.sound('jump')
    // Player launches using their dragged slingshot vector (0 if idle!)
    if (playerAimed) {
      balls[0].vx = clamp(aimX * 4.4, -460, 460)
      balls[0].vy = clamp(aimY * 4.4, -460, 460)
    }
    // Bots aim toward center ring with subtle skill variance
    for (let i = 1; i < 4; i++) {
      const b = balls[i]
      const tx = cx + (rng() - 0.5) * (hard ? 42 : 78)
      const ty = cy + (rng() - 0.5) * (hard ? 42 : 78)
      const dx = tx - b.x,
        dy = ty - b.y,
        d = dist(dx, dy) || 1
      const pwr = 225 + rng() * (hard ? 45 : 75)
      b.vx = (dx / d) * pwr
      b.vy = (dy / d) * pwr
    }
  }

  function scoreRound() {
    scoredRound = true
    for (const b of balls) {
      if (b.out) continue
      const d = dist(b.x - cx, b.y - cy)
      const pts = d < 38 ? 4 : d < 86 ? 2 : d <= ringR ? 1 : 0
      // Only award ring points if the marble actually launched (prevents idle player scoring at start rim)
      if (b.id === 0 && !playerAimed) continue
      scores[b.id] += pts
      if (b.id === 0 && pts > 0) {
        fx.sound('goal')
        const at = view ? view.projectMarble(b.x, b.y) : { x: b.x, y: b.y }
        fx.burst(at.x, at.y, gold, 10 + pts * 2)
        fx.say(195, 290, pts === 4 ? 'TAM MERKEZ! +4' : '+' + pts + ' PUAN!', gold)
      }
    }
  }

  return {
    duration: Math.ceil(rounds * len),
    press(x, y) {
      if (launched) return
      dragging = true
      ax = x
      ay = y
    },
    move(x, y) {
      if (!dragging || launched) return
      // Pull back like a slingshot (or push forward cleanly — opposite pull vector launches!)
      const dx = ax - x,
        dy = ay - y
      const d = dist(dx, dy)
      if (d > 8) {
        const k = Math.min(115, d) / d
        aimX = dx * k
        aimY = dy * k
        playerAimed = true
      }
    },
    release() {
      dragging = false
    },
    update(dt) {
      t += dt
      local = t % len
      if (Math.floor(t / len) > round && round < rounds - 1) setupRound()
      if (!launched && local >= 2.2) launchAll()
      if (!scoredRound && local >= 4.15) scoreRound()

      if (launched) {
        const drag = Math.exp(-2.15 * dt)
        for (const b of balls) {
          if (b.out) continue
          b.x += b.vx * dt
          b.y += b.vy * dt
          b.vx *= drag
          b.vy *= drag
          if (dist(b.x - cx, b.y - cy) > ringR + 24) {
            b.out = true
            if (b.lastHit >= 0) {
              scores[b.lastHit] += 2
              if (b.lastHit === 0) {
                fx.sound('goal')
                fx.say(195, 260, 'DIŞARI SEKTİRDİN! +2', gold)
              }
            }
            fx.sound('drop')
          }
        }
        // Elastic billiard marble-to-marble collisions!
        for (const a of balls) {
          if (a.out) continue
          for (const b of balls) {
            if (b.id <= a.id || b.out) continue
            const dx = b.x - a.x,
              dy = b.y - a.y,
              d = dist(dx, dy) || 0.01
            if (d >= 32) continue
            const ux = dx / d,
              uy = dy / d,
              ov = (32 - d) * 0.5
            a.x -= ux * ov
            a.y -= uy * ov
            b.x += ux * ov
            b.y += uy * ov
            const rel = (a.vx - b.vx) * ux + (a.vy - b.vy) * uy
            if (rel <= 0) continue
            const imp = rel * 1.04
            a.vx -= ux * imp
            a.vy -= uy * imp
            b.vx += ux * imp
            b.vy += uy * imp
            a.lastHit = b.id
            b.lastHit = a.id
            fx.sound('hit')
            if (a.id === 0 || b.id === 0) {
              fx.shake(4)
              const at = view ? view.projectMarble((a.x + b.x) / 2, (a.y + b.y) / 2) : { x: a.x, y: a.y }
              fx.burst(at.x, at.y, gold, 6)
            }
          }
        }
      }
    },
    draw(c) {
      view.drawMarbles(c, { time: t, balls, aimX, aimY, aiming: !launched })

      // Draw crisp projected slingshot arrow from player's marble while aiming
      if (!launched && playerAimed) {
        const start = view.projectMarble(balls[0].x, balls[0].y, 16)
        const end = view.projectMarble(balls[0].x + aimX * 1.35, balls[0].y + aimY * 1.35, 16)
        line(c, [start.x, start.y, end.x, end.y], gold, 6)
        c.save()
        c.translate(end.x, end.y)
        c.rotate(Math.atan2(end.y - start.y, end.x - start.x))
        poly(c, [-14, -10, 6, 0, -14, 10], gold, 2.5, ink)
        c.restore()
      } else if (!launched) {
        const pos = view.projectMarble(balls[0].x, balls[0].y, 18)
        oval(c, pos.x, pos.y, 24, 24, '', 3, gold)
      }

      box(c, 24, 74, 342, 50, ink, 14)
      label(c, 'TUR ' + (round + 1) + '/3  •  MERKEZ +4  •  SEKTİR +2', 195, 92, 13, cream, 0)
      label(
        c,
        !launched
          ? playerAimed
            ? 'Nişan kilitli! Atışa hazır…'
            : 'Geri çekip merkeze nişan al!'
          : 'MİSKETLER ÇARPIŞIYOR!',
        195,
        112,
        17,
        gold,
        0,
      )

      box(c, 34, 566, 322 * (1 - local / len), 4, gold, 2)
      pop(c, !launched ? 'Geri çek • Bırakıp nişanını ayarla' : 'Sarı daireye en yakın kazanır!', 195, 544, 17, cream)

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
          ? 'Misket Meydanı’nda ' + scores[0] + ' puan topladın!'
          : 'Misketlerin çemberin dışına uçtu!',
      }
    },
  }
}
