import { clamp, colors, dist, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

// Inspired by Super Mario Party Jamboree's S-Tier "Hot-Hot Hop" + collapsing tiles survival!
export const sicaktas: Factory = (rng, hard, fx) => {
  const tiles = Array.from({ length: 16 }, () => ({ heat: 0, gone: 0, owner: -1 }))
  const players = colors.map((_, id) => ({
    id,
    x: 195 + (id % 2 ? 72 : -72),
    y: 340 + (id >= 2 ? 72 : -72),
    vx: 0,
    vy: 0,
    hop: 0,
    air: 0,
    stun: 0,
    alive: 0,
    kos: 0,
    last: -1,
  }))
  let t = 0,
    ax = 0,
    ay = 0,
    dx = 0,
    dy = 0,
    beamAngle = 0

  function tileIndex(x: number, y: number) {
    const col = Math.floor((x - (195 - 144)) / 72)
    const row = Math.floor((y - (340 - 144)) / 72)
    if (col < 0 || col > 3 || row < 0 || row > 3) return -1
    return row * 4 + col
  }

  function hop(p: (typeof players)[number]) {
    if (p.hop > 0 || p.air > 0 || p.stun > 0) return
    p.hop = 0.001
    if (p.id === 0) fx.sound('jump')
  }

  const score = (p: (typeof players)[number]) => Math.floor(p.alive) + p.kos * 3

  return {
    duration: 16,
    press(x, y) {
      ax = x
      ay = y
      dx = dy = 0
    },
    move(x, y) {
      dx = x - ax
      dy = y - ay
    },
    release() {
      hop(players[0])
      dx = dy = 0
    },
    update(dt, input) {
      t += dt
      if (!input.down) dx = dy = 0
      const beamSpeed = (hard ? 1.55 : 1.15) + t * 0.045
      beamAngle += beamSpeed * dt

      // Cool down or respawn tiles
      for (const ti of tiles) {
        if (ti.gone > 0) {
          ti.gone = Math.max(0, ti.gone - dt)
          if (ti.gone === 0) ti.heat = 0
        } else if (ti.heat > 0) {
          ti.heat = Math.max(0, ti.heat - dt * 0.25)
        }
      }

      for (const p of players) {
        p.stun = Math.max(0, p.stun - dt)
        if (p.hop > 0) {
          p.hop += dt / 0.44
          if (p.hop >= 1) p.hop = 0
        }
        if (p.air > 0) {
          p.air = Math.max(0, p.air - dt)
          if (p.air === 0) {
            const safeIdx = tiles.findIndex((ti) => ti.gone === 0 && ti.heat < 0.6)
            const idx = safeIdx >= 0 ? safeIdx : Math.floor(rng() * 16)
            tiles[idx].gone = 0
            tiles[idx].heat = 0
            p.x = 195 + ((idx % 4) - 1.5) * 72
            p.y = 340 + (Math.floor(idx / 4) - 1.5) * 72
            p.vx = p.vy = 0
          }
          continue
        }
        p.alive += dt

        let mx = dx,
          my = dy
        if (p.id > 0) {
          // Bot AI seeks coolest intact tile and hops over approaching sweeper bar!
          let bestIdx = -1,
            bestVal = -999
          for (let i = 0; i < 16; i++) {
            if (tiles[i].gone > 0 || tiles[i].heat > 0.85) continue
            const tx = 195 + ((i % 4) - 1.5) * 72
            const ty = 340 + (Math.floor(i / 4) - 1.5) * 72
            const v = (1 - tiles[i].heat) * 165 - dist(p.x - tx, p.y - ty) * 0.42 + Math.sin(t * 2 + i + p.id) * 10
            if (v > bestVal) {
              bestVal = v
              bestIdx = i
            }
          }
          if (bestIdx >= 0) {
            mx = 195 + ((bestIdx % 4) - 1.5) * 72 - p.x
            my = 340 + (Math.floor(bestIdx / 4) - 1.5) * 72 - p.y
          }
          const rx = p.x - 195,
            ry = p.y - 340
          const perp = Math.abs(-Math.sin(beamAngle) * rx + Math.cos(beamAngle) * ry)
          if (perp < 30 && dist(rx, ry) > 20 && rng() < (hard ? 0.3 : 0.2)) hop(p)
        }

        const n = Math.max(24, dist(mx, my))
        const spd = p.id === 0 ? 175 : hard ? 150 : 128
        if (p.stun <= 0) {
          p.vx += ((dist(mx, my) > 5 ? (mx / n) * spd : 0) - p.vx) * dt * 9
          p.vy += ((dist(mx, my) > 5 ? (my / n) * spd : 0) - p.vy) * dt * 9
        }
        p.x = clamp(p.x + p.vx * dt, 58, 332)
        p.y = clamp(p.y + p.vy * dt, 204, 476)

        // Sweeper bar collision (if grounded!)
        if (p.hop <= 0) {
          const rx = p.x - 195,
            ry = p.y - 340
          const perp = Math.abs(-Math.sin(beamAngle) * rx + Math.cos(beamAngle) * ry)
          const r = dist(rx, ry)
          if (perp < 16 && r > 22 && r < 146) {
            p.stun = 0.45
            p.vx += Math.cos(beamAngle + Math.PI / 2) * 260
            p.vy += Math.sin(beamAngle + Math.PI / 2) * 260
            if (p.id === 0) {
              fx.shake(6)
              fx.sound('hit')
              fx.say(195, 295, 'ZIPLA!', red)
            }
          }
        }

        // Heat up tile underfoot & fall if tile is gone!
        if (p.hop <= 0) {
          const idx = tileIndex(p.x, p.y)
          if (idx < 0 || tiles[idx].gone > 0) {
            p.air = 2.0
            const culprit = idx >= 0 ? tiles[idx].owner : p.last
            if (culprit >= 0 && culprit !== p.id && dist(players[culprit].vx, players[culprit].vy) > 25)
              players[culprit].kos++
            if (p.id === 0) {
              fx.sound('drop')
              fx.shake(5)
              const at = view ? view.projectHotStones(p.x, p.y) : { x: p.x, y: p.y }
              fx.burst(at.x, at.y, '#99ffff', 12)
              fx.say(195, 300, 'SUYA DÜŞTÜN!', '#8afaff')
            }
          } else {
            tiles[idx].heat += dt * (hard ? 1.55 : 1.15)
            tiles[idx].owner = p.id
            if (tiles[idx].heat >= 1) {
              tiles[idx].gone = 4.2
              fx.sound('step')
            }
          }
        }
      }

      // Playful player-to-player bumping!
      for (const a of players) {
        if (a.air > 0) continue
        for (const b of players) {
          if (b.id <= a.id || b.air > 0) continue
          const bx = b.x - a.x,
            by = b.y - a.y,
            d = dist(bx, by)
          if (d > 0.1 && d < 36) {
            const ux = bx / d,
              uy = by / d,
              push = (36 - d) * 0.5
            a.x -= ux * push
            a.y -= uy * push
            b.x += ux * push
            b.y += uy * push
            a.vx -= ux * 65
            a.vy -= uy * 65
            b.vx += ux * 65
            b.vy += uy * 65
            a.last = b.id
            b.last = a.id
          }
        }
      }
    },
    draw(c) {
      const scores = players.map(score)
      const top = Math.max(...scores)
      const leader = top > 0 ? scores.indexOf(top) : -1
      view.drawHotStones(c, { time: t, tiles, players, beamAngle, leader })

      const me = players[0]
      if (me.air <= 0) {
        const tip = view.projectHotStones(me.x, me.y, 64)
        pointer(c, clamp(tip.x, 22, 368), clamp(tip.y - 12, 105, 560))
      }
      if (dist(dx, dy) > 4 && me.air <= 0) {
        const k = 42 / Math.max(42, dist(dx, dy))
        oval(c, ax, ay, 40, 40, '#10182b88', 2, cream)
        oval(c, ax + dx * k, ay + dy * k, 17, 17, gold, 3)
      }

      box(c, 26, 74, 338, 44, ink, 14)
      label(c, 'KIZARAN TAŞ ÇÖKER!  •  BIRAK VE ZIPLA!', 195, 96, 15, gold, 0)
      pop(c, me.air > 0 ? 'Geri dönüyorsun!' : 'Sürükle • Bırakınca zıpla!', 195, 548, 19, cream)

      for (const p of players) {
        const x = 53 + p.id * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, p.id ? cream : gold, 14, 3)
        face(c, p.id, x - 17, 623, 16)
        label(c, '' + score(p), x + 17, 623, 21, ink, 0)
      }
    },
    finish() {
      const s = players.map(score)
      return {
        scores: s,
        unit: 'puan',
        message: players[0].kos
          ? 'Sıcak taşlarda ' + players[0].kos + ' rakibi suya düşürdün!'
          : 'Kızaran taşlarda ' + Math.floor(players[0].alive) + ' saniye ayakta kaldın.',
      }
    },
  }
}
