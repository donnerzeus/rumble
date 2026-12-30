import { clamp, dist, colors, names, type Factory } from '../engine.ts'
import { cream, ink, gold, oval, box, label, pop, face, poly } from '../art.ts'
import { view } from '../three/index.ts'

const cx = 195,
  cy = 337
export const duba: Factory = (rng, hard, fx) => {
  let t = 0,
    ax = 0,
    ay = 0,
    dx = 0,
    dy = 0,
    tx = 0,
    ty = 0,
    radius = 164,
    shrunk = false
  let waveCount = 0
  const waves: { x: number; y: number; r: number; hits: Set<number>; id: number }[] = []
  const ps = colors.map((_, i) => ({
    id: i,
    x: cx + Math.sin(i * 1.57) * 93,
    y: cy + Math.cos(i * 1.57) * 93,
    vx: 0,
    vy: 0,
    stun: 0,
    air: 0,
    dash: 0,
    cool: i ? 0.8 + rng() : 0,
    next: 1.1 + rng() * 1.4,
    aimX: 0,
    aimY: 0,
    alive: 0,
    hits: 0,
    last: -1,
    hitAt: 0,
    waved: false,
  }))
  const impact = (x: number, y: number, h = 20) => (view ? view.impact(x, y, h) : { x, y })
  function burst(x: number, y: number, color: string, count?: number) {
    const at = impact(x, y)
    fx.burst(at.x, at.y, color, count)
  }
  const score = (p: (typeof ps)[number]) => Math.floor(p.alive) + p.hits * 3
  function impulse(p: (typeof ps)[number], x: number, y: number, k: number) {
    const n = Math.max(0.01, dist(x, y))
    p.vx += (k * x) / n
    p.vy += (k * y) / n
  }
  function dash(p: (typeof ps)[number], x: number, y: number) {
    if (p.cool > 0 || p.air || p.stun > 0 || dist(x, y) < 5) return
    p.vx *= 0.35
    p.vy *= 0.35
    impulse(p, x, y, 565)
    p.cool = 1.04
    p.dash = 0.19
    burst(p.x, p.y, cream, 6)
    if (!p.id) fx.sound('jump')
  }
  function wave(p: (typeof ps)[number]) {
    if (p.waved) return
    p.waved = true
    if (!p.id) waveCount++
    waves.push({ x: p.x, y: p.y, r: 0, hits: new Set(), id: p.id })
    fx.sound('drop')
    if (!p.id) fx.say(195, 494, 'Dalga geliyor!')
  }
  return {
    duration: 14,
    press(x, y) {
      ax = x
      ay = y
      dx = dy = 0
      if (ps[0].air) wave(ps[0])
    },
    move(x, y) {
      dx = x - ax
      dy = y - ay
    },
    release(x, y) {
      dash(ps[0], x - ax, y - ay)
      dx = dy = 0
    },
    update(dt, input) {
      t += dt
      if (!shrunk && t >= 6) {
        shrunk = true
        fx.say(195, 168, 'Duba küçülüyor!', '#ff725c')
        fx.sound('step')
      }
      radius = 164 - (hard ? 43 : 26) * clamp((t - 6) / 7, 0, 1)
      if (!input.down) dx = dy = 0
      const live = ps.filter((p) => !p.air)
      tx += (live.reduce((a, p) => a + p.x - cx, 0) / 310 - tx) * dt * 4
      ty += (live.reduce((a, p) => a + p.y - cy, 0) / 310 - ty) * dt * 4
      for (const p of ps) {
        p.dash -= dt
        p.cool -= dt
        p.stun -= dt
        if (p.air) {
          p.air = Math.max(0, p.air - dt)
          if (p.id && p.air < 0.95) wave(p)
          if (!p.air) {
            p.x = cx + (p.x - cx) * 0.27
            p.y = cy + (p.y - cy) * 0.27
            p.last = -1
            p.vx = p.vy = 0
            p.cool = 0.32
            p.next = t + 0.8 + rng()
            p.waved = false
            burst(p.x, p.y, cream)
          }
          continue
        }
        p.alive += dt
        let mx = dx,
          my = dy
        if (p.id) {
          const target = live
            .filter((b) => b !== p)
            .sort((a, b) => dist(p.x - a.x, p.y - a.y) - dist(p.x - b.x, p.y - b.y))[0]
          const risk = dist(p.x - cx, p.y - cy) > radius * 0.73
          mx = (target && !risk ? target.x : cx) - p.x
          my = (target && !risk ? target.y : cy) - p.y
          if (t < p.next - 0.32) {
            p.aimX = mx
            p.aimY = my
          } else if (t >= p.next) {
            dash(p, p.aimX, p.aimY)
            p.next = t + (hard ? 1.25 : 1.6) + rng() * 1.3
          } else {
            mx = 0
            my = 0
          }
        }
        const norm = Math.max(25, dist(mx, my)),
          accel = p.id ? (hard ? 506 : 392) : 700
        if (p.stun <= 0 && p.dash <= 0) {
          p.vx += ((accel * mx) / norm) * dt
          p.vy += ((accel * my) / norm) * dt
        }
        const drag = Math.exp(-(p.dash > 0 ? 2.8 : p.stun > 0 ? 2.3 : 4.2) * dt)
        p.vx = (p.vx + tx * dt * 460) * drag
        p.vy = (p.vy + ty * dt * 460) * drag
        p.x += p.vx * dt
        p.y += p.vy * dt
      }
      for (const a of live)
        for (const b of live) {
          if (a.id >= b.id) continue
          const x = b.x - a.x,
            y = b.y - a.y,
            n = dist(x, y) || 0.01
          if (n >= 42) continue
          const ux = x / n,
            uy = y / n,
            overlap = (42 - n) / 2
          a.x -= overlap * ux
          a.y -= overlap * uy
          b.x += overlap * ux
          b.y += overlap * uy
          const speed = (a.vx - b.vx) * ux + (a.vy - b.vy) * uy
          if (speed <= 0) continue
          const f = speed * 0.86
          a.vx -= ux * f
          a.vy -= uy * f
          b.vx += ux * f
          b.vy += uy * f
          for (const [u, v] of [
            [a, b],
            [b, a],
          ]) {
            if (speed > 45) {
              v.last = u.id
              v.hitAt = t
            }
            if (u.dash > 0) {
              impulse(v, v.x - u.x, v.y - u.y, 210)
              v.stun = 0.34
              u.dash = 0
              fx.shake(5)
              fx.sound('hit')
              burst((u.x + v.x) / 2, (u.y + v.y) / 2, gold)
            }
          }
        }
      for (const w of waves) {
        w.r += dt * 365
        for (const p of live)
          if (!w.hits.has(p.id) && w.id !== p.id && dist(p.x - w.x, p.y - w.y) < w.r) {
            w.hits.add(p.id)
            impulse(p, p.x - w.x, p.y - w.y, 320)
            p.last = w.id
            p.hitAt = t
            p.stun = 0.13
          }
      }
      while (waves[0]?.r > 310) waves.shift()
      for (const p of live)
        if (dist(p.x - cx, p.y - cy) > radius + 4) {
          p.air = 1.65
          if (p.last >= 0 && t - p.hitAt < 1.8) {
            ps[p.last].hits++
            const at = impact(p.x, p.y)
            fx.say(clamp(at.x, 78, 312), at.y - 25, names[p.last] + ' +3', gold)
          }
          burst(p.x, p.y, '#c4ffff', 18)
          fx.sound('drop')
        }
    },
    draw(c) {
      const scores = ps.map(score)
      const top = Math.max(...scores)
      const leader = top > 0 ? scores.indexOf(top) : -1
      view.drawArena(c, ps, waves, t, radius, tx, ty, leader)
      const p = ps[0]
      if (dist(dx, dy) > 4 && !p.air) {
        // Bold projected shoulder-tackle aim arrow on the deck
        const n = dist(dx, dy)
        const start = impact(p.x, p.y, 6)
        const end = impact(p.x + (dx / n) * 68, p.y + (dy / n) * 68, 6)
        c.save()
        c.translate(start.x, start.y)
        c.rotate(Math.atan2(end.y - start.y, end.x - start.x))
        const len = Math.max(30, dist(end.x - start.x, end.y - start.y))
        poly(
          c,
          [20, -4, len - 14, -4, len - 14, -10, len, 0, len - 14, 10, len - 14, 4, 20, 4],
          p.cool > 0 ? '#ffffff88' : gold,
          2,
          ink,
        )
        c.restore()
        const k = 43 / Math.max(43, n)
        oval(c, ax, ay, 41, 41, '#10182b80', 2, cream)
        oval(c, ax + dx * k, ay + dy * k, 18, 18, p.cool > 0 ? cream : gold, 3)
      }
      pop(
        c,
        p.air
          ? p.waved
            ? 'Geri dönüyorsun!'
            : 'Dokun, dalga gönder!'
          : p.cool > 0
            ? 'Omuz hazırlanıyor…'
            : dist(dx, dy) > 4
              ? 'Bırak ve omuz at!'
              : 'Sürükleyerek yürü',
        195,
        543,
        21,
        p.cool > 0 ? cream : gold,
      )
      for (const q of ps) {
        const x = 53 + q.id * 95
        box(c, x - 40, 592, 80, 50, ink, 14, 3)
        box(c, x - 40, 588, 80, 49, q.id ? cream : gold, 14, 3)
        face(c, q.id, x - 17, 615, 16)
        label(c, '' + score(q), x + 17, 614, 21, ink, 0)
      }
    },
    finish() {
      return {
        scores: ps.map(score),
        unit: 'puan',
        message: ps[0].hits
          ? ps[0].hits + ' kez rakip düşürdün!' + (waveCount ? ' ' + waveCount + ' dalga gönderdin.' : '')
          : 'Dubada ' + Math.floor(ps[0].alive) + ' saniye kaldın.',
      }
    },
  }
}
