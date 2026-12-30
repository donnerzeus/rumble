import { clamp, colors, dist, drag, drop, grab, pack, refill, solo, span, sticks, unpack, wanderer, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'
import type { TrampItem } from '../three/trampoline.ts'

// 3D Aerial Bounce & Stomp Star Collector (Trambolin Yıldızı) — Jamboree Trampoline Time archetype!
export const trambolin: Factory = (rng, hard, fx, { me, seats, only } = solo(fx)) => {
  const bot = (id: number) => seats[id] === 'bot'
  const scores = [0, 0, 0, 0]
  const starts: [number, number][] = [
    [-68, 56],
    [68, 56],
    [-68, -56],
    [68, -56],
  ]
  const players = colors.map((_, id) => ({
    id,
    x: starts[id][0],
    z: starts[id][1],
    h: 18 + id * 14,
    vh: 220,
    vx: 0,
    vz: 0,
    stomp: false,
    stun: 0,
    superBounce: false,
  }))

  function makeItem(kind: 'star' | 'mega' | 'bomb'): TrampItem {
    const a = rng() * Math.PI * 2
    const r = 18 + rng() * 92
    return {
      x: Math.cos(a) * r,
      z: Math.sin(a) * r,
      h: kind === 'mega' ? 116 : kind === 'bomb' ? 54 + rng() * 44 : 42 + rng() * 72,
      kind,
      active: true,
    }
  }

  const items: TrampItem[] = [
    makeItem('star'),
    makeItem('star'),
    makeItem('star'),
    makeItem('star'),
    makeItem('star'),
    makeItem('star'),
    makeItem('mega'),
    makeItem('bomb'),
    makeItem('bomb'),
  ]

  let t = 0,
    matDip = 0
  const stomps = [0, 0, 0, 0]
  const stick = sticks()
  const minds = colors.map(() => wanderer(rng, hard ? 0.7 : 0.85, hard ? 1.3 : 1.6))

  return {
    duration: 15,
    press(x, y, seat = me) {
      grab(stick[seat], x, y)
    },
    move(x, y, seat = me) {
      drag(stick[seat], x, y)
    },
    release(_x, _y, seat = me) {
      drop(stick[seat])
      const p = players[seat]
      if (p.h > 26 && !p.stomp && p.stun <= 0) {
        p.stomp = true
        p.vh = -390
        stomps[seat]++
        only(seat).sound('jump')
      }
    },
    update(dt, input) {
      t += dt
      matDip = Math.max(0, matDip - dt * 4.5)
      if (!input.down) drop(stick[me])

      // Gentle circular drift on floating bombs
      for (const it of items) {
        if (it.kind === 'bomb' && it.active) {
          const a = Math.atan2(it.z, it.x) + dt * (hard ? 0.85 : 0.6)
          const r = clamp(dist(it.x, it.z), 36, 98)
          it.x = Math.cos(a) * r
          it.z = Math.sin(a) * r
        }
      }

      for (const p of players) {
        if (p.stun > 0) p.stun = Math.max(0, p.stun - dt)
        let { dx: mx, dy: my } = stick[p.id]
        if (bot(p.id)) {
          // Bots drift toward the nearest star and prefer the mega one
          const to = minds[p.id](dt, () => {
            const cost = (it: TrampItem) => dist(it.x - p.x, it.z - p.z) - (it.kind === 'mega' ? 40 : 0)
            const best = items.filter((it) => it.kind !== 'bomb').reduce((a, b) => (cost(b) < cost(a) ? b : a))
            return { x: best.x - p.x, y: best.z - p.z }
          })
          mx = to.x
          my = to.y
          if (p.h > 78 && p.vh < 0 && rng() < (hard ? 0.03 : 0.014)) {
            p.stomp = true
            p.vh = -360
          }
        }
        const n = Math.max(24, dist(mx, my))
        const spd = p.stun > 0 ? 30 : !bot(p.id) ? 158 : hard ? 132 : 112
        const tvx = dist(mx, my) > 5 ? (mx / n) * spd : 0
        const tvz = dist(mx, my) > 5 ? (my / n) * spd : 0
        p.vx += (tvx - p.vx) * Math.min(1, dt * 8)
        p.vz += (tvz - p.vz) * Math.min(1, dt * 8)
        p.x += p.vx * dt
        p.z += p.vz * dt
        const r = dist(p.x, p.z)
        if (r > 112) {
          p.x = (p.x / r) * 112
          p.z = (p.z / r) * 112
        }

        // Gravity & springy trampoline bounce physics!
        p.vh -= (p.stomp ? 1100 : 540) * dt
        p.h += p.vh * dt
        if (p.h <= 0) {
          p.h = 0
          const wasStomp = p.stomp
          p.stomp = false
          p.vh = wasStomp ? 375 : 275
          if (wasStomp) {
            matDip = 1
            const at = view ? view.projectTramp(p.x, p.z, 10) : { x: 195, y: 380 }
            only(p.id).sound('hit')
            only(p.id).shake(4)
            only(p.id).burst(at.x, at.y, gold, 10)
            // Shockwave knocks nearby rivals outward!
            for (const o of players) {
              if (o.id === p.id) continue
              const d = dist(o.x - p.x, o.z - p.z)
              if (d < 82) {
                const ux = (o.x - p.x) / (d || 1),
                  uz = (o.z - p.z) / (d || 1)
                o.vx += ux * 165
                o.vz += uz * 165
              }
            }
          } else only(p.id).sound('step')
        }

        // Check item collection in 3D space!
        for (let i = 0; i < items.length; i++) {
          const it = items[i]
          if (!it.active) continue
          const d3 = Math.hypot(it.x - p.x, it.z - p.z, it.h - (p.h + 24))
          if (d3 < 34) {
            if (it.kind === 'bomb') {
              if (p.stun <= 0) {
                p.stun = 0.75
                scores[p.id] = Math.max(0, scores[p.id] - 2)
                items[i] = makeItem('bomb')
                only(p.id).sound('hit')
                only(p.id).shake(6)
                only(p.id).say(195, 290, 'DİKENLİ BALON! -2', red)
              }
            } else {
              const pts = it.kind === 'mega' ? 3 : 1
              scores[p.id] += pts
              const kind = it.kind
              items[i] = makeItem(kind)
              const at = view ? view.projectTramp(p.x, p.z, p.h + 24) : { x: 195, y: 300 }
              only(p.id).sound(pts > 1 ? 'win' : 'goal')
              only(p.id).burst(at.x, at.y, pts > 1 ? '#58f2ff' : gold, pts > 1 ? 14 : 8)
              only(p.id).say(195, 280, pts > 1 ? 'MEGA YILDIZ! +3' : '+1 YILDIZ!', pts > 1 ? '#58f2ff' : gold)
            }
          }
        }
      }
    },
    draw(c) {
      const top = Math.max(...scores)
      const leader = top > 0 ? scores.indexOf(top) : -1
      view.drawTrampoline(c, { time: t, players, items, matDip, leader, me })

      const p = players[me]
      const { dx, dy } = stick[me]
      const tip = view.projectTramp(p.x, p.z, p.h + 62)
      pointer(c, clamp(tip.x, 22, 368), clamp(tip.y - 10, 108, 560))

      if (dist(dx, dy) > 4 && p.stun <= 0) {
        const k = 42 / Math.max(42, dist(dx, dy))
        oval(c, stick[me].x, stick[me].y, 40, 40, '#10182b88', 2, cream)
        oval(c, stick[me].x + dx * k, stick[me].y + dy * k, 17, 17, gold, 3)
      }

      box(c, 22, 74, 346, 44, ink, 14)
      label(c, 'YILDIZ KAP (+1/+3)  •  BIRAKINCA SERT ZIPLA!', 195, 96, 13.5, gold, 0)
      pop(c, 'Sürükle yön ver • Bırakıp mega zıpla!', 195, 552, 17.5, cream)

      colors.forEach((_, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i === me ? gold : cream, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + scores[i], x + 17, 623, 21, ink, 0)
      })
    },
    snapshot: () => ({
      n: [...pack(players, ['x', 'z', 'vx', 'vz', 'h', 'vh']), ...pack(items, ['x', 'z', 'h'])],
      c: [t, matDip, ...pack(players, ['stun'])],
      d: [scores, stomps, players.map((p) => p.stomp), items.map((it) => it.kind)],
    }),
    apply({ n, c, d }) {
      unpack(items, ['x', 'z', 'h'], n, unpack(players, ['x', 'z', 'vx', 'vz', 'h', 'vh'], n))
      ;[t, matDip] = c
      unpack(players, ['stun'], c, 2)
      refill(scores, d[0])
      refill(stomps, d[1])
      players.forEach((p, i) => (p.stomp = (d[2] as boolean[])[i]))
      items.forEach((it, i) => (it.kind = (d[3] as TrampItem['kind'][])[i]))
    },
    own: (seat) => ({ n: span(seat * 6, 6), d: [2] }),
    finish() {
      return {
        scores,
        unit: 'yıldız',
        message: stomps[me]
          ? 'Trambolinde ' + stomps[me] + ' sert zıplayışla ' + scores[me] + ' yıldız topladın!'
          : 'Gökyüzünden ' + scores[me] + ' yıldız kaptın.',
      }
    },
  }
}
