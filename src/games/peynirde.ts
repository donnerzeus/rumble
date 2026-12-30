import { clamp, colors, dist, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

// Inspired by Super Mario Party Jamboree's #1 S-Tier "Camera-Ready"!
export const peynirde: Factory = (rng, hard, fx) => {
  const rounds = 4,
    len = 3.5
  const players = colors.map((_, id) => ({
    id,
    x: 115 + (id % 2) * 160,
    y: 280 + Math.floor(id / 2) * 130,
    vx: 0,
    vy: 0,
    dash: 0,
    cool: 0,
    stun: 0,
  }))
  const scores = [0, 0, 0, 0]
  let t = 0,
    round = -1,
    local = 0,
    ax = 0,
    ay = 0,
    dx = 0,
    dy = 0,
    frameX = 195,
    frameY = 345,
    pigeonX = 195,
    pigeonY = 345,
    hasPigeon = false,
    snapped = false,
    flash = 0,
    perfects = 0

  const frameR = hard ? 72 : 84

  function nextRound() {
    round++
    snapped = false
    frameX = 112 + rng() * 166
    frameY = 265 + rng() * 165
    hasPigeon = round >= 1
    if (hasPigeon) {
      const ang = rng() * Math.PI * 2
      pigeonX = clamp(frameX + Math.cos(ang) * 58, 86, 304)
      pigeonY = clamp(frameY + Math.sin(ang) * 54, 240, 445)
    }
  }
  nextRound()

  function dash(p: (typeof players)[number], x: number, y: number) {
    if (p.cool > 0 || p.stun > 0 || dist(x, y) < 6) return
    const n = dist(x, y)
    p.vx = (x / n) * 480
    p.vy = (y / n) * 480
    p.dash = 0.18
    p.cool = 0.9
    if (p.id === 0) fx.sound('jump')
  }

  function snapPhoto() {
    snapped = true
    flash = 1
    fx.sound('whistle')
    for (const p of players) {
      const d = dist(p.x - frameX, p.y - frameY)
      const bombed = hasPigeon && dist(p.x - pigeonX, p.y - pigeonY) < 40
      let gain = 0
      if (bombed) {
        scores[p.id] = Math.max(0, scores[p.id] - 1)
        if (p.id === 0) {
          fx.shake(6)
          fx.sound('hit')
          fx.say(195, 290, 'GÜVERCİN BOZDU! -1', red)
        }
      } else if (d < frameR * 0.42) {
        gain = 4
        if (p.id === 0) {
          perfects++
          fx.sound('goal')
          fx.burst(195, 310, gold, 14)
          fx.say(195, 280, 'KUSURSUZ POZ! +4', gold)
        }
      } else if (d <= frameR) {
        gain = 2
        if (p.id === 0) {
          fx.sound('goal')
          fx.burst(195, 310, '#79f26d', 8)
          fx.say(195, 280, 'KAREDESİN! +2', cream)
        }
      } else if (p.id === 0) {
        fx.sound('drop')
        fx.say(195, 280, 'Kare dışındasın!', '#ff967d')
      }
      scores[p.id] += gain
    }
  }

  return {
    duration: rounds * len,
    press(x, y) {
      ax = x
      ay = y
      dx = dy = 0
    },
    move(x, y) {
      dx = x - ax
      dy = y - ay
    },
    release(x, y) {
      dash(players[0], x - ax, y - ay)
      dx = dy = 0
    },
    update(dt, input) {
      t += dt
      local = t % len
      flash = Math.max(0, flash - dt * 2.6)
      if (!input.down) dx = dy = 0
      if (Math.floor(t / len) > round && round < rounds - 1) nextRound()
      if (!snapped && local >= len - 0.65) snapPhoto()

      const posing = snapped
      for (const p of players) {
        p.dash = Math.max(0, p.dash - dt)
        p.cool = Math.max(0, p.cool - dt)
        p.stun = Math.max(0, p.stun - dt)
        if (posing) {
          p.vx *= 0.8
          p.vy *= 0.8
          continue
        }
        let mx = dx,
          my = dy
        if (p.id > 0) {
          mx = frameX - p.x
          my = frameY - p.y
          if (hasPigeon && dist(p.x - pigeonX, p.y - pigeonY) < 54) {
            mx += (p.x - pigeonX) * 2
            my += (p.y - pigeonY) * 2
          }
          if (p.cool <= 0 && dist(p.x - frameX, p.y - frameY) < 70 && rng() < (hard ? 0.04 : 0.02)) {
            const rival = players.find((q) => q !== p && dist(q.x - p.x, q.y - p.y) < 56)
            if (rival) dash(p, rival.x - p.x, rival.y - p.y)
          }
        }
        const n = Math.max(22, dist(mx, my))
        const spd = p.id === 0 ? 190 : hard ? 156 : 132
        if (p.stun <= 0 && p.dash <= 0) {
          p.vx += ((dist(mx, my) > 5 ? (mx / n) * spd : 0) - p.vx) * dt * 9
          p.vy += ((dist(mx, my) > 5 ? (my / n) * spd : 0) - p.vy) * dt * 9
        }
        const drag = Math.exp(-(p.dash > 0 ? 3.2 : 5.5) * dt)
        p.vx *= drag
        p.vy *= drag
        p.x = clamp(p.x + p.vx * dt, 58, 332)
        p.y = clamp(p.y + p.vy * dt, 212, 476)
      }

      // Shoving & bumping for the golden center spot!
      for (const a of players) {
        for (const b of players) {
          if (b.id <= a.id) continue
          const bx = b.x - a.x,
            by = b.y - a.y,
            d = dist(bx, by)
          if (d > 0.1 && d < 40) {
            const ux = bx / d,
              uy = by / d,
              ov = (40 - d) * 0.5
            a.x -= ux * ov
            a.y -= uy * ov
            b.x += ux * ov
            b.y += uy * ov
            if (a.dash > 0) {
              b.vx += ux * 290
              b.vy += uy * 290
              b.stun = 0.35
              a.dash = 0
              fx.sound('hit')
              if (a.id === 0 || b.id === 0) fx.shake(5)
            } else if (b.dash > 0) {
              a.vx -= ux * 290
              a.vy -= uy * 290
              a.stun = 0.35
              b.dash = 0
              fx.sound('hit')
              if (a.id === 0 || b.id === 0) fx.shake(5)
            }
          }
        }
      }
    },
    draw(c) {
      const top = Math.max(...scores)
      const leader = top > 0 ? scores.indexOf(top) : -1
      view.drawPhotoBooth(c, {
        time: t,
        players,
        frameX,
        frameY,
        frameR,
        pigeonX,
        pigeonY,
        hasPigeon,
        posing: snapped,
        leader,
      })

      const me = players[0]
      const tip = view.projectPhoto(me.x, me.y, 64)
      pointer(c, clamp(tip.x, 22, 368), clamp(tip.y - 12, 105, 560))

      if (dist(dx, dy) > 4 && !snapped) {
        const k = 42 / Math.max(42, dist(dx, dy))
        oval(c, ax, ay, 40, 40, '#10182b88', 2, cream)
        oval(c, ax + dx * k, ay + dy * k, 17, 17, me.cool > 0 ? cream : gold, 3)
      }

      // Camera shutter flash + Polaroid snapshot freeze border!
      if (flash > 0.02) {
        c.fillStyle = 'rgba(255,254,242,' + (flash * 0.72).toFixed(3) + ')'
        c.fillRect(0, 0, 390, 676)
      }
      if (snapped) {
        box(c, 16, 134, 358, 396, '', 14, 8, cream)
        box(c, 16, 134, 358, 396, '', 14, 2.5, ink)
      } else {
        oval(c, 344, 146, 5, 5, red)
        label(c, 'REC', 321, 147, 12, cream, 3)
      }

      box(c, 24, 74, 342, 48, ink, 14)
      const leftSnap = Math.max(0, Math.ceil(len - 0.65 - local))
      label(
        c,
        'POZ ' + (round + 1) + '/' + rounds + '  •  ' + (snapped ? 'FLAŞ! ÇEKİLDİ!' : leftSnap + ' sn — MERKEZE KOŞ!'),
        195,
        98,
        16,
        snapped ? gold : leftSnap <= 1 ? '#ff8566' : cream,
        0,
      )
      pop(c, snapped ? 'PEYNİİİR!' : hasPigeon ? 'Güvercinlere dikkat! Omuz at!' : 'Bırakınca omuz at!', 195, 548, 19, gold)

      for (let i = 0; i < 4; i++) {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i ? cream : gold, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + scores[i], x + 17, 623, 21, ink, 0)
      }
    },
    finish() {
      return {
        scores,
        unit: 'puan',
        message: perfects
          ? perfects + ' kez tam merkezde kusursuz poz verdin!'
          : 'Galata Meydanı’nda ' + scores[0] + ' puan topladın.',
      }
    },
  }
}
