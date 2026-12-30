import { clamp, colors, dist, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

export const boss: Factory = (rng, hard, fx) => {
  const players = colors.map((_, id) => ({
    id,
    x: 105 + id * 60,
    y: 420 + (id % 2) * 35,
    vx: 0,
    vy: 0,
    stun: 0,
    simits: 0,
  }))
  const crates = [0, 1, 2].map((i) => ({
    x: 95 + i * 100,
    y: 235 + i * 82,
    vx: 0,
  }))
  const simits = Array.from({ length: 6 }, () => ({
    x: 78 + rng() * 234,
    y: 235 + rng() * 245,
    active: true,
  }))

  let t = 0,
    ax = 0,
    ay = 0,
    dx = 0,
    dy = 0,
    tiltX = 0,
    gagaX = 195,
    gagaY = 200,
    gagaDive = 0,
    diveClock = 0,
    baitTarget = -1,
    neckCount = 0,
    ringHits = 0,
    toss: { x: number; y: number; progress: number; hit: boolean } | null = null,
    lastPhase = 1,
    botTossClock = 0

  const phase = (): 1 | 2 | 3 => (t < 10 ? 1 : t < 20 ? 2 : 3)

  function spawnSimit(s: (typeof simits)[number]) {
    s.x = 78 + rng() * 234
    s.y = 235 + rng() * 245
    s.active = true
  }

  return {
    duration: 30,
    press(x, y) {
      ax = x
      ay = y
      dx = dy = 0
      const ph = phase()
      if (ph === 2 && players[0].simits > 0) {
        // Tap a rival to toss a bait simit and lure Captain Gaga onto them!
        const rival = players.slice(1).find((q) => dist(q.x - x, q.y - y) < 58)
        if (rival) {
          players[0].simits--
          baitTarget = rival.id
          fx.sound('jump')
          fx.say(195, 250, 'YEM ATILDI!', gold)
        }
      } else if (ph === 3 && !toss) {
        toss = { x: clamp(x, 65, 325), y: 470, progress: 0, hit: false }
        fx.sound('jump')
      }
    },
    move(x, y) {
      dx = x - ax
      dy = y - ay
    },
    release(x, y) {
      if (phase() === 3 && !toss && ay - y > 35) {
        toss = { x: clamp(x, 65, 325), y: 470, progress: 0, hit: false }
        fx.sound('jump')
      }
      dx = dy = 0
    },
    update(dt, input) {
      t += dt
      if (!input.down) dx = dy = 0
      const ph = phase()
      if (ph !== lastPhase) {
        lastPhase = ph
        fx.sound('whistle')
        if (ph === 2) fx.say(195, 270, '2. ETAP: GAGA DALIYOR!', '#ff8c59')
        if (ph === 3) {
          fx.say(195, 270, 'FİNAL: SİMİT HALKASI AT!', gold)
          players[0].x = 195
          players[0].y = 432
        }
      }

      tiltX = ph === 1 ? Math.sin(t * (hard ? 1.8 : 1.35)) : Math.sin(t * 0.9) * 0.35

      // Stage 1: sliding wooden crates across the tilting ferry deck
      if (ph === 1) {
        for (const cr of crates) {
          cr.vx = clamp(cr.vx + tiltX * 420 * dt, -220, 220)
          cr.x += cr.vx * dt
          if (cr.x < 66) {
            cr.x = 66
            cr.vx *= -0.5
          }
          if (cr.x > 324) {
            cr.x = 324
            cr.vx *= -0.5
          }
        }
      }

      // Stage 2: Giant Captain Gaga locks onto bait or richest player and swoops!
      if (ph === 2) {
        diveClock += dt
        const cycle = hard ? 2.4 : 2.9
        const target =
          baitTarget >= 0
            ? players[baitTarget]
            : players.slice().sort((a, b) => b.simits - a.simits)[0]
        const f = (diveClock % cycle) / cycle
        if (f < 0.68) {
          gagaX += (target.x - gagaX) * dt * (hard ? 3.8 : 2.9)
          gagaY += (target.y - gagaY) * dt * (hard ? 3.8 : 2.9)
          gagaDive = 0
        } else {
          gagaDive = Math.sin(((f - 0.68) / 0.32) * Math.PI)
          if (f > 0.8 && f - dt / cycle <= 0.8) {
            baitTarget = -1
            for (const p of players) {
              if (dist(p.x - gagaX, p.y - gagaY) < 52) {
                p.stun = 0.85
                p.simits = Math.max(0, p.simits - 2)
                if (p.id === 0) {
                  fx.shake(8)
                  fx.sound('hit')
                  fx.say(195, 290, 'GAGA KAPTI! -2', red)
                }
              }
            }
          }
        }
      } else if (ph === 1) {
        gagaX = 195 + Math.sin(t * 1.6) * 90
        gagaY = 190
        gagaDive = 0
      } else {
        // Stage 3: Captain Gaga struts left-right at the ferry bow while players toss simit rings!
        gagaX = 195 + Math.sin(t * (hard ? 2.5 : 1.9)) * 102
        gagaY = 205
        gagaDive = 0
        if (toss) {
          toss.progress += dt * 1.85
          if (toss.progress >= 1) {
            const hit = Math.abs(toss.x - gagaX) < (hard ? 42 : 52)
            if (hit) {
              ringHits++
              neckCount = Math.min(6, neckCount + 1)
              players[0].simits += 3
              fx.sound('goal')
              fx.burst(gagaX, 240, gold, 14)
              fx.say(195, 260, 'TAM İSABET! +3', gold)
            } else {
              fx.sound('drop')
              fx.say(195, 270, 'Kaçtı!', cream)
            }
            toss = null
          }
        }
        botTossClock += dt
        if (botTossClock >= 1.7) {
          botTossClock = 0
          for (const b of players.slice(1)) {
            if (rng() < (hard ? 0.62 : 0.45)) b.simits += 3
          }
        }
      }

      // Move all 4 players in Phases 1 & 2
      if (ph < 3) {
        for (const p of players) {
          if (p.stun > 0) {
            p.stun = Math.max(0, p.stun - dt)
            continue
          }
          let mx = 0,
            my = 0
          if (p.id === 0) {
            mx = dx
            my = dy
          } else {
            const nearest = simits
              .filter((s) => s.active)
              .sort((a, b) => dist(p.x - a.x, p.y - a.y) - dist(p.x - b.x, p.y - b.y))[0]
            if (nearest) {
              mx = nearest.x - p.x
              my = nearest.y - p.y
            }
            if (ph === 2 && dist(p.x - gagaX, p.y - gagaY) < 68) {
              mx = p.x - gagaX
              my = p.y - gagaY
            }
          }
          const n = Math.max(24, dist(mx, my))
          const spd = p.id === 0 ? 168 : hard ? 132 : 112
          const targetVx = dist(mx, my) > 5 ? (mx / n) * spd : 0
          const targetVy = dist(mx, my) > 5 ? (my / n) * spd : 0
          p.vx += (targetVx + tiltX * 68 - p.vx) * dt * 8
          p.vy += (targetVy - p.vy) * dt * 8
          p.x = clamp(p.x + p.vx * dt, 62, 328)
          p.y = clamp(p.y + p.vy * dt, 228, 495)

          if (ph === 1) {
            for (const cr of crates) {
              if (dist(p.x - cr.x, p.y - cr.y) < 34) {
                p.stun = 0.65
                p.vx = Math.sign(p.x - cr.x || 1) * 180
                if (p.id === 0) {
                  fx.shake(6)
                  fx.sound('hit')
                  fx.say(195, 300, 'Sandık çarptı!', red)
                }
              }
            }
          }

          for (const s of simits) {
            if (s.active && dist(p.x - s.x, p.y - s.y) < 28) {
              p.simits += 1
              spawnSimit(s)
              if (p.id === 0) {
                fx.sound('goal')
                const at = view ? view.projectGaga(p.x, p.y) : { x: p.x, y: p.y }
                fx.burst(at.x, at.y, gold, 8)
                fx.say(at.x, at.y - 24, '+1 Simit', gold)
              }
            }
          }
        }
      }
    },
    draw(c) {
      const ph = phase()
      view.drawGaga(c, {
        time: t,
        phase: ph,
        tiltX,
        players,
        crates,
        simits,
        gagaX,
        gagaY,
        gagaDive,
        neckCount,
        toss,
      })

      if (ph < 3) {
        const me = players[0]
        const tip = view.projectGaga(me.x, me.y, 62)
        pointer(c, clamp(tip.x, 22, 368), clamp(tip.y - 12, 105, 560))
        if (dist(dx, dy) > 4 && me.stun <= 0) {
          const k = 42 / Math.max(42, dist(dx, dy))
          oval(c, ax, ay, 40, 40, '#10182b88', 2, cream)
          oval(c, ax + dx * k, ay + dy * k, 17, 17, gold, 3)
        }
      }

      box(c, 20, 74, 350, 48, ink, 14)
      const stageTitle =
        ph === 1
          ? 'ETAP 1/3  •  SİMİT TOPLA, SANDIKTAN KAÇ!'
          : ph === 2
            ? 'ETAP 2/3  •  GAGA DALIYOR! KAÇ!'
            : 'ETAP 3/3  •  GAGA’YA SİMİT HALKASI AT!'
      label(c, stageTitle, 195, 98, 15, ph === 3 ? gold : ph === 2 ? '#ff8b66' : cream, 0)

      if (ph === 3) {
        pop(c, 'Kaptan’a dokun, halka at!', 195, 548, 19, gold)
      }

      for (const p of players) {
        const x = 53 + p.id * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, p.id ? cream : gold, 14, 3)
        face(c, p.id, x - 17, 623, 16)
        label(c, '' + p.simits, x + 17, 623, 21, ink, 0)
      }
    },
    finish() {
      return {
        scores: players.map((p) => p.simits),
        unit: 'simit',
        message: ringHits
          ? 'Kaptan Gaga’nın boynuna ' + ringHits + ' simit geçirdin!'
          : 'Kaptan Gaga’dan ' + players[0].simits + ' simit kopardın.',
      }
    },
  }
}
