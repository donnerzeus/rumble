import { colors, dist, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'
import type { SpinCoin } from '../three/carousel.ts'

// 3D Giant Spinning Carnival Wheel (Fırıldak Döner!) — Jamboree Bumper Spinner Survival!
export const firildak: Factory = (rng, hard, fx) => {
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
    flipClock = 4.8,
    ax = 0,
    ay = 0,
    dx = 0,
    dy = 0,
    kos = 0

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
      if (dist(dx, dy) > 8) players[0].moved = true
    },
    release() {
      const me = players[0]
      const n = dist(dx, dy)
      if (!me.out && n > 10 && me.dash <= 0) {
        me.vx += (dx / n) * 280
        me.vz += (dy / n) * 280
        me.dash = 0.2
        me.moved = true
        fx.sound('jump')
      }
      dx = dy = 0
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
      if (!input.down) dx = dy = 0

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
        if (p.id > 0 || p.moved) {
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

        let mx = dx,
          my = dy
        if (p.id > 0) {
          // Bots chase nearest coin while staying safely away from the spinning rim!
          let best = coins[0],
            bestD = 9999
          for (const co of coins) {
            if (!co.active) continue
            const d = dist(co.x - p.x, co.z - p.z)
            if (d < bestD) {
              bestD = d
              best = co
            }
          }
          mx = r > 98 ? -p.x : best.x - p.x
          my = r > 98 ? -p.z : best.z - p.z
        }
        const n = Math.max(24, dist(mx, my))
        const spd = p.id === 0 ? 158 : hard ? 132 : 112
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
            if (p.id === 0) {
              fx.sound('goal')
              const at = view ? view.projectCarousel(p.x, p.z, 26) : { x: 195, y: 340 }
              fx.burst(at.x, at.y, gold, 8)
              fx.say(195, 290, 'ALTIN! +2', gold)
            }
          }
        }

        // Fell off the spinning wheel!
        if (nr > radius) {
          p.out = true
          p.fall = 0
          p.respawn = 1.9
          if (p.lastHit >= 0 && p.lastHit !== p.id) {
            scores[p.lastHit] += 3
            if (p.lastHit === 0) {
              kos++
              fx.sound('win')
              fx.shake(5)
              fx.say(195, 270, 'DIŞARI ATTIN! +3', gold)
            }
          }
          if (p.id === 0) {
            fx.sound('drop')
            fx.shake(6)
            fx.say(195, 280, 'SUYA DÜŞTÜN!', red)
          }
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
          if (a.id === 0 || b.id === 0) {
            fx.sound('hit')
            fx.shake(4)
          }
        }
      }
    },
    draw(c) {
      const top = Math.max(...scores)
      const leader = top > 0 ? scores.indexOf(top) : -1
      view.drawCarousel(c, { time: t, wheelAngle, players, coins, leader })

      const me = players[0]
      if (!me.out) {
        const tip = view.projectCarousel(me.x, me.z, 62)
        pointer(c, tip.x, tip.y - 12)
      }
      if (dist(dx, dy) > 4 && !me.out) {
        const k = 42 / Math.max(42, dist(dx, dy))
        oval(c, ax, ay, 40, 40, '#10182b88', 2, cream)
        oval(c, ax + dx * k, ay + dy * k, 17, 17, gold, 3)
      }

      box(c, 22, 74, 346, 44, ink, 14)
      label(c, 'ALTIN KAP (+2) • RAKİBİ SUYA İT (+3)!', 195, 96, 14, gold, 0)
      pop(c, spinDir > 0 ? 'Çark saat yönünde dönüyor!' : 'TERS YÖNE DÖNÜYOR!', 195, 552, 18, cream)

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
        message: kos
          ? 'Dönen çarkta ' + kos + ' rakibi suya atıp ' + scores[0] + ' puan aldın!'
          : 'Fırıldakta dengeni koruyup ' + scores[0] + ' puan topladın.',
      }
    },
  }
}
