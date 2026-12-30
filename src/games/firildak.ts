import { colors, dist, drag, drop, grab, pack, refill, solo, span, sticks, unpack, wanderer, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'
import type { SpinCoin } from '../three/carousel.ts'

// 3D Giant Spinning Carnival Wheel (Fırıldak Döner!) — Jamboree Bumper Spinner Survival!
export const firildak: Factory = (rng, hard, fx, { me, seats, only } = solo(fx)) => {
  const bot = (id: number) => seats[id] === 'bot'
  const scores = [0, 0, 0, 0]
  const radius = 136
  const starts: [number, number][] = [
    [-58, 62],
    [58, 62],
    [-58, -62],
    [58, -62],
  ]
  const players = colors.map((_, id) => ({
    id,
    x: starts[id][0],
    z: starts[id][1],
    vx: 0,
    vz: 0,
    dash: 0,
    out: false,
    fall: 0,
    respawn: 0,
    lastHit: -1,
    secAcc: 0,
    moved: false,
  }))

  function makeCoin(): SpinCoin {
    const a = rng() * Math.PI * 2
    const r = 34 + rng() * 82
    return { x: Math.cos(a) * r, z: Math.sin(a) * r, active: true }
  }
  const coins: SpinCoin[] = Array.from({ length: 6 }, makeCoin)

  let t = 0,
    wheelAngle = 0,
    spinDir = 1,
    flipClock = 4.8
  const kos = [0, 0, 0, 0]
  const stick = sticks()
  const minds = colors.map(() => wanderer(rng, hard ? 0.95 : 1.1, hard ? 2 : 2.4))

  return {
    duration: 16,
    press(x, y, seat = me) {
      grab(stick[seat], x, y)
    },
    move(x, y, seat = me) {
      drag(stick[seat], x, y)
      if (dist(stick[seat].dx, stick[seat].dy) > 8) players[seat].moved = true
    },
    release(_x, _y, seat = me) {
      const p = players[seat]
      const { dx, dy } = stick[seat]
      const n = dist(dx, dy)
      if (!p.out && n > 10 && p.dash <= 0) {
        p.vx += (dx / n) * 280
        p.vz += (dy / n) * 280
        p.dash = 0.2
        p.moved = true
        only(seat).sound('jump')
      }
      drop(stick[seat])
    },
    update(dt, input) {
      t += dt
      flipClock -= dt
      if (flipClock <= 0) {
        spinDir = -spinDir
        flipClock = 4.6
        fx.sound('whistle')
        fx.say(195, 250, 'TERS YÖN!', gold)
      }
      const omega = spinDir * (hard ? 1.15 : 0.92)
      wheelAngle += omega * dt
      if (!input.down) drop(stick[me])

      for (const p of players) {
        if (p.dash > 0) p.dash = Math.max(0, p.dash - dt)
        if (p.out) {
          p.fall = Math.min(1, p.fall + dt * 2.2)
          p.respawn -= dt
          if (p.respawn <= 0) {
            p.out = false
            p.fall = 0
            p.x = starts[p.id][0] * 0.7
            p.z = starts[p.id][1] * 0.7
            p.vx = p.vz = 0
            p.lastHit = -1
          }
          continue
        }

        // Survival point each second on the spinning wheel (gated on movement for idle safety!)
        if (bot(p.id) || p.moved) {
          p.secAcc += dt
          if (p.secAcc >= 1) {
            p.secAcc -= 1
            scores[p.id]++
          }
        }

        // Carousel tangential rotational carry + outward centrifugal tug!
        const r = dist(p.x, p.z)
        if (r > 1) {
          p.x += (-omega * p.z) * dt * 0.72
          p.z += (omega * p.x) * dt * 0.72
          const cent = (hard ? 38 : 30) * (r / radius)
          p.vx += (p.x / r) * cent * dt
          p.vz += (p.z / r) * cent * dt
        }

        let { dx: mx, dy: my } = stick[p.id]
        if (bot(p.id)) {
          // Bots head for the nearest coin, and always back away from the spinning rim in time
          const to = minds[p.id](dt, () => {
            const near = (co: SpinCoin) => dist(co.x - p.x, co.z - p.z)
            const best = coins.reduce((a, b) => (near(b) < near(a) ? b : a))
            return { x: best.x - p.x, y: best.z - p.z }
          })
          mx = r > 98 ? -p.x : to.x
          my = r > 98 ? -p.z : to.y
        }
        const n = Math.max(24, dist(mx, my))
        const spd = !bot(p.id) ? 158 : hard ? 132 : 112
        if (p.dash <= 0) {
          const tvx = dist(mx, my) > 5 ? (mx / n) * spd : 0
          const tvz = dist(mx, my) > 5 ? (my / n) * spd : 0
          p.vx += (tvx - p.vx) * Math.min(1, dt * 7.5)
          p.vz += (tvz - p.vz) * Math.min(1, dt * 7.5)
        }
        p.x += p.vx * dt
        p.z += p.vz * dt

        // Keep out of central spire (radius 22)
        const nr = dist(p.x, p.z)
        if (nr < 24 && nr > 0.1) {
          p.x = (p.x / nr) * 24
          p.z = (p.z / nr) * 24
        }

        // Collect golden coins (+2)!
        for (let i = 0; i < coins.length; i++) {
          if (coins[i].active && dist(coins[i].x - p.x, coins[i].z - p.z) < 28) {
            scores[p.id] += 2
            coins[i] = makeCoin()
            const at = view ? view.projectCarousel(p.x, p.z, 26) : { x: 195, y: 340 }
            only(p.id).sound('goal')
            only(p.id).burst(at.x, at.y, gold, 8)
            only(p.id).say(195, 290, 'ALTIN! +2', gold)
          }
        }

        // Fell off the spinning wheel!
        if (nr > radius) {
          p.out = true
          p.fall = 0
          p.respawn = 1.9
          if (p.lastHit >= 0 && p.lastHit !== p.id) {
            scores[p.lastHit] += 3
            kos[p.lastHit]++
            only(p.lastHit).sound('win')
            only(p.lastHit).shake(5)
            only(p.lastHit).say(195, 270, 'DIŞARI ATTIN! +3', gold)
          }
          only(p.id).sound('drop')
          only(p.id).shake(6)
          only(p.id).say(195, 280, 'SUYA DÜŞTÜN!', red)
        }
      }

      // Shoulder-check collisions between players!
      for (const a of players) {
        if (a.out) continue
        for (const b of players) {
          if (b.id <= a.id || b.out) continue
          const d = dist(b.x - a.x, b.z - a.z) || 0.1
          if (d >= 36) continue
          const ux = (b.x - a.x) / d,
            uz = (b.z - a.z) / d
          const powerA = a.dash > 0 ? 250 : 95
          const powerB = b.dash > 0 ? 250 : 95
          a.vx -= ux * powerB
          a.vz -= uz * powerB
          b.vx += ux * powerA
          b.vz += uz * powerA
          a.lastHit = b.id
          b.lastHit = a.id
          for (const { id } of [a, b]) {
            only(id).sound('hit')
            only(id).shake(4)
          }
        }
      }
    },
    draw(c) {
      const top = Math.max(...scores)
      const leader = top > 0 ? scores.indexOf(top) : -1
      view.drawCarousel(c, { time: t, wheelAngle, players, coins, leader, me })

      const p = players[me]
      const { dx, dy } = stick[me]
      if (!p.out) {
        const tip = view.projectCarousel(p.x, p.z, 62)
        pointer(c, tip.x, tip.y - 12)
      }
      if (dist(dx, dy) > 4 && !p.out) {
        const k = 42 / Math.max(42, dist(dx, dy))
        oval(c, stick[me].x, stick[me].y, 40, 40, '#10182b88', 2, cream)
        oval(c, stick[me].x + dx * k, stick[me].y + dy * k, 17, 17, gold, 3)
      }

      box(c, 22, 74, 346, 44, ink, 14)
      label(c, 'ALTIN KAP (+2) • RAKİBİ SUYA İT (+3)!', 195, 96, 14, gold, 0)
      pop(c, spinDir > 0 ? 'Çark saat yönünde dönüyor!' : 'TERS YÖNE DÖNÜYOR!', 195, 552, 18, cream)

      colors.forEach((_, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i === me ? gold : cream, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + scores[i], x + 17, 623, 21, ink, 0)
      })
    },
    snapshot: () => ({
      n: pack(players, ['x', 'z', 'vx', 'vz']),
      c: [t, wheelAngle, ...pack(players, ['dash', 'fall'])],
      d: [spinDir, scores, kos, players.map((p) => p.out), coins],
    }),
    apply({ n, c, d }) {
      unpack(players, ['x', 'z', 'vx', 'vz'], n)
      ;[t, wheelAngle] = c
      unpack(players, ['dash', 'fall'], c, 2)
      spinDir = d[0] as number
      refill(scores, d[1])
      refill(kos, d[2])
      players.forEach((p, i) => (p.out = (d[3] as boolean[])[i]))
      refill(coins, d[4])
    },
    own: (seat) => ({ n: span(seat * 4, 4), c: [2 + seat * 2], out: 3 + seat * 2 }),
    finish() {
      return {
        scores,
        unit: 'puan',
        message: kos[me]
          ? 'Dönen çarkta ' + kos[me] + ' rakibi suya atıp ' + scores[me] + ' puan aldın!'
          : 'Fırıldakta dengeni koruyup ' + scores[me] + ' puan topladın.',
      }
    },
  }
}
