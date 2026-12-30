import { clamp, colors, dist, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

const GRID = 16

// Courtyard territory-capture (Paper.io / Qix-style) from Rumble-Mahalle-Kupasi.pdf!
export const tebesir: Factory = (rng, hard, fx) => {
  const size = 288
  const cellPx = size / GRID
  const left = 195 - size / 2
  const top = 340 - size / 2
  const owner = new Int8Array(GRID * GRID).fill(-1)
  const trail = new Int8Array(GRID * GRID).fill(-1)

  const homes = [
    [2, 13],
    [13, 13],
    [2, 2],
    [13, 2],
  ]

  function seedHome(id: number) {
    const [hc, hr] = homes[id]
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        owner[(hr + dr) * GRID + (hc + dc)] = id
      }
    }
  }

  const players = colors.map((_, id) => {
    seedHome(id)
    const [hc, hr] = homes[id]
    return {
      id,
      x: left + (hc + 0.5) * cellPx,
      y: top + (hr + 0.5) * cellPx,
      vx: 0,
      vy: 0,
      stun: 0,
      out: false,
      cuts: 0,
      botDir: rng() * Math.PI * 2,
      botClock: 0.4 + rng() * 0.6,
    }
  })

  let t = 0,
    ax = 0,
    ay = 0,
    dx = 0,
    dy = 0

  function cellAt(x: number, y: number) {
    const c = clamp(Math.floor((x - left) / cellPx), 0, GRID - 1)
    const r = clamp(Math.floor((y - top) / cellPx), 0, GRID - 1)
    return r * GRID + c
  }

  function clearTrail(id: number) {
    for (let i = 0; i < trail.length; i++) if (trail[i] === id) trail[i] = -1
  }

  function claimArea(id: number) {
    let added = 0
    for (let i = 0; i < trail.length; i++) {
      if (trail[i] === id) {
        owner[i] = id
        trail[i] = -1
        added++
      }
    }
    // Flood-fill from outside border to find all cells enclosed inside player's chalk loop!
    const visited = new Uint8Array(GRID * GRID)
    const queue: number[] = []
    for (let i = 0; i < GRID; i++) {
      for (const edge of [i, (GRID - 1) * GRID + i, i * GRID, i * GRID + GRID - 1]) {
        if (owner[edge] !== id && !visited[edge]) {
          visited[edge] = 1
          queue.push(edge)
        }
      }
    }
    for (let head = 0; head < queue.length; head++) {
      const idx = queue[head]
      const r = Math.floor(idx / GRID),
        c = idx % GRID
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nr = r + dr,
          nc = c + dc
        if (nr < 0 || nr >= GRID || nc < 0 || nc >= GRID) continue
        const ni = nr * GRID + nc
        if (!visited[ni] && owner[ni] !== id) {
          visited[ni] = 1
          queue.push(ni)
        }
      }
    }
    for (let i = 0; i < owner.length; i++) {
      if (!visited[i] && owner[i] !== id) {
        owner[i] = id
        added++
      }
    }
    return added
  }

  function countArea(id: number) {
    let n = 0
    for (let i = 0; i < owner.length; i++) if (owner[i] === id) n++
    return n
  }

  const scoreOf = (id: number) => Math.max(0, countArea(id) - 9) + players[id].cuts * 4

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
      dx = dy = 0
    },
    update(dt, input) {
      t += dt
      if (!input.down) dx = dy = 0

      for (const p of players) {
        if (p.stun > 0) {
          p.stun = Math.max(0, p.stun - dt)
          p.vx *= 0.85
          p.vy *= 0.85
          continue
        }
        let mx = dx,
          my = dy
        if (p.id > 0) {
          p.botClock -= dt
          const [hc, hr] = homes[p.id]
          const hx = left + (hc + 0.5) * cellPx
          const hy = top + (hr + 0.5) * cellPx
          const trailLen = trail.reduce((acc, v) => acc + (v === p.id ? 1 : 0), 0)
          if (trailLen >= (hard ? 7 : 5)) {
            mx = hx - p.x
            my = hy - p.y
          } else {
            if (p.botClock <= 0) {
              p.botDir += (rng() - 0.5) * 2.1
              p.botClock = 0.45 + rng() * 0.55
            }
            mx = Math.cos(p.botDir) * 80 + (195 - p.x) * 0.35
            my = Math.sin(p.botDir) * 80 + (340 - p.y) * 0.35
          }
        }
        const n = Math.max(22, dist(mx, my))
        const spd = p.id === 0 ? 152 : hard ? 132 : 112
        p.vx = dist(mx, my) > 5 ? (mx / n) * spd : 0
        p.vy = dist(mx, my) > 5 ? (my / n) * spd : 0
        p.x = clamp(p.x + p.vx * dt, left + 8, left + size - 8)
        p.y = clamp(p.y + p.vy * dt, top + 8, top + size - 8)

        const idx = cellAt(p.x, p.y)
        // Did we slice across a rival's open chalk trail?!
        const victim = trail[idx]
        if (victim >= 0 && victim !== p.id) {
          clearTrail(victim)
          const v = players[victim]
          const [hc, hr] = homes[victim]
          v.x = left + (hc + 0.5) * cellPx
          v.y = top + (hr + 0.5) * cellPx
          v.out = false
          v.stun = 0.9
          p.cuts++
          if (p.id === 0) {
            fx.sound('goal')
            fx.shake(6)
            const at = view ? view.projectCourtyard(p.x, p.y) : { x: p.x, y: p.y }
            fx.burst(at.x, at.y, gold, 12)
            fx.say(195, 280, 'ÇİZGİ KESTİN! +4', gold)
          } else if (victim === 0) {
            fx.sound('hit')
            fx.shake(6)
            fx.say(195, 280, 'ÇİZGİN KESİLDİ!', red)
          }
        }

        if (owner[idx] === p.id) {
          if (p.out) {
            const added = claimArea(p.id)
            p.out = false
            if (p.id === 0 && added > 0) {
              fx.sound('goal')
              const at = view ? view.projectCourtyard(p.x, p.y) : { x: p.x, y: p.y }
              fx.burst(at.x, at.y, gold, Math.min(16, 6 + added))
              fx.say(195, 290, '+' + added + ' ALAN!', gold)
            }
          }
        } else {
          p.out = true
          trail[idx] = p.id
        }
      }
    },
    draw(c) {
      const scores = [0, 1, 2, 3].map(scoreOf)
      const topScore = Math.max(...scores)
      const leader = topScore > 0 ? scores.indexOf(topScore) : -1
      view.drawCourtyard(c, { time: t, owner, trail, players, leader })

      const me = players[0]
      const tip = view.projectCourtyard(me.x, me.y, 60)
      pointer(c, clamp(tip.x, 22, 368), clamp(tip.y - 12, 105, 560))

      if (dist(dx, dy) > 4 && me.stun <= 0) {
        const k = 42 / Math.max(42, dist(dx, dy))
        oval(c, ax, ay, 40, 40, '#10182b88', 2, cream)
        oval(c, ax + dx * k, ay + dy * k, 17, 17, gold, 3)
      }

      box(c, 22, 74, 346, 44, ink, 14)
      label(c, 'HALKA ÇİZ, BÖLGENE DÖN!  •  ÇİZGİ KES +4!', 195, 96, 15, gold, 0)
      pop(c, me.out ? 'Bölgene dönüp alanı kapat!' : 'Dışarı çıkıp şekil çiz!', 195, 548, 19, me.out ? gold : cream)

      for (let i = 0; i < 4; i++) {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i ? cream : gold, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + scores[i], x + 17, 623, 21, ink, 0)
      }
    },
    finish() {
      const scores = [0, 1, 2, 3].map(scoreOf)
      return {
        scores,
        unit: 'puan',
        message: players[0].cuts
          ? 'Avluda ' + players[0].cuts + ' çizgi kestin, ' + scores[0] + ' puan aldın!'
          : 'Tebeşirle ' + scores[0] + ' puanlık alan kaptın.',
      }
    },
  }
}
