import { clamp, colors, dist, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

// 3D Hot-Potato Tag (Çaydanlık Bomba!) in an Istanbul Tea Garden!
export const caydanlik: Factory = (rng, hard, fx) => {
  const scores = [0, 0, 0, 0]
  const starts: [number, number][] = [
    [110, 430],
    [280, 430],
    [110, 260],
    [280, 260],
  ]
  const players = colors.map((_, id) => ({
    id,
    x: starts[id][0],
    y: starts[id][1],
    vx: 0,
    vy: 0,
    dash: 0,
    stun: 0,
    safeAcc: 0,
    moved: false,
  }))

  let t = 0,
    ax = 0,
    ay = 0,
    dx = 0,
    dy = 0,
    holder = 0, // Player starts with the kettle OR gets chased — starting on player ensures idle player can't win!
    fuse = 4.6,
    fuseMax = 4.6,
    passLock = 0,
    passes = 0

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
      if (n > 10 && me.stun <= 0 && me.dash <= 0) {
        me.vx = (dx / n) * 340
        me.vy = (dy / n) * 340
        me.dash = 0.2
        me.moved = true
        fx.sound('jump')
      }
      dx = dy = 0
    },
    update(dt, input) {
      t += dt
      fuse -= dt
      passLock = Math.max(0, passLock - dt)
      if (!input.down) dx = dy = 0

      // Kettle boils over -> BOOM!
      if (fuse <= 0) {
        const victim = players[holder]
        victim.stun = 1.0
        scores[holder] = Math.max(0, scores[holder] - 3)
        if (holder === 0) {
          fx.sound('hit')
          fx.shake(8)
          const at = view ? view.projectKettle(victim.x, victim.y, 40) : { x: 195, y: 340 }
          fx.burst(at.x, at.y, red, 18)
          fx.say(195, 280, 'ÇAYDANLIK PATLADI! -3', red)
        } else {
          fx.sound('goal')
          fx.shake(5)
          const at = view ? view.projectKettle(victim.x, victim.y, 40) : { x: 195, y: 340 }
          fx.burst(at.x, at.y, gold, 14)
          fx.say(195, 280, 'PATLADI!', gold)
        }
        // Hand new kettle to another player
        holder = (holder + 1 + Math.floor(rng() * 3)) % 4
        fuseMax = Math.max(3.6, fuseMax - 0.35)
        fuse = fuseMax
        passLock = 0.45
      }

      for (const p of players) {
        if (p.dash > 0) p.dash = Math.max(0, p.dash - dt)
        if (p.stun > 0) p.stun = Math.max(0, p.stun - dt)

        // Earn +1 point every second you stay kettle-free (only if moving or bot!)
        if (p.id !== holder && p.stun <= 0 && (p.id > 0 || p.moved)) {
          p.safeAcc += dt
          if (p.safeAcc >= 1.0) {
            p.safeAcc -= 1.0
            scores[p.id]++
          }
        }

        let mx = dx,
          my = dy
        if (p.id > 0) {
          if (p.id === holder) {
            // Kettle holder aggressively chases closest non-stunned target!
            let best = players[0],
              bestD = 9999
            for (const o of players) {
              if (o.id === p.id) continue
              const d = dist(o.x - p.x, o.y - p.y)
              if (d < bestD) {
                bestD = d
                best = o
              }
            }
            mx = best.x - p.x
            my = best.y - p.y
          } else {
            // Safe bots flee from the kettle holder while staying inside the square!
            const h = players[holder]
            const fxv = p.x - h.x,
              fyv = p.y - h.y,
              fd = dist(fxv, fyv) || 1
            mx = (fxv / fd) * 120 + (195 - p.x) * 0.65
            my = (fyv / fd) * 120 + (345 - p.y) * 0.65
          }
        }

        const n = Math.max(24, dist(mx, my))
        const holderBoost = p.id === holder ? 1.14 : 1
        const spd = (p.id === 0 ? 168 : hard ? 148 : 128) * holderBoost
        if (p.dash <= 0) {
          const tvx = p.stun > 0 || dist(mx, my) <= 5 ? 0 : (mx / n) * spd
          const tvy = p.stun > 0 || dist(mx, my) <= 5 ? 0 : (my / n) * spd
          p.vx += (tvx - p.vx) * Math.min(1, dt * 10)
          p.vy += (tvy - p.vy) * Math.min(1, dt * 10)
        }
        p.x = clamp(p.x + p.vx * dt, 42, 348)
        p.y = clamp(p.y + p.vy * dt, 192, 498)
      }

      // Check kettle tag collisions!
      if (passLock <= 0) {
        const h = players[holder]
        for (const o of players) {
          if (o.id === holder || o.stun > 0) continue
          const d = dist(o.x - h.x, o.y - h.y)
          if (d < 40) {
            const prev = holder
            holder = o.id
            passLock = 0.55
            const ux = (o.x - h.x) / (d || 1),
              uy = (o.y - h.y) / (d || 1)
            h.vx -= ux * 140
            h.vy -= uy * 140
            if (prev === 0) {
              passes++
              scores[0] += 2
              fx.sound('goal')
              fx.shake(4)
              const at = view ? view.projectKettle(o.x, o.y, 40) : { x: 195, y: 340 }
              fx.burst(at.x, at.y, gold, 10)
              fx.say(195, 290, 'DEVRETTİN! +2', gold)
            } else if (holder === 0) {
              fx.sound('drop')
              fx.shake(5)
              fx.say(195, 290, 'SENDE! HEMEN AT!', red)
            }
            break
          }
        }
      }
    },
    draw(c) {
      const top = Math.max(...scores)
      const leader = top > 0 ? scores.indexOf(top) : -1
      const fuseRatio = clamp(1 - fuse / fuseMax, 0, 1)
      view.drawKettle(c, { time: t, players, holder, fuseRatio, leader })

      const me = players[0]
      const tip = view.projectKettle(me.x, me.y, 62)
      pointer(c, clamp(tip.x, 22, 368), clamp(tip.y - 12, 110, 560))

      if (dist(dx, dy) > 4 && me.stun <= 0) {
        const k = 42 / Math.max(42, dist(dx, dy))
        oval(c, ax, ay, 40, 40, '#10182b88', 2, cream)
        oval(c, ax + dx * k, ay + dy * k, 17, 17, gold, 3)
      }

      box(c, 22, 74, 346, 48, ink, 14)
      label(
        c,
        holder === 0 ? 'ÇAYDANLIK SENDE! RAKİBE ÇARP (+2)!' : 'SICAK ÇAYDANLIKTAN KAÇ (+1/sn)!',
        195,
        92,
        13.5,
        holder === 0 ? '#ff8a6b' : gold,
        0,
      )
      box(c, 48, 106, 294, 8, '#263a63', 4)
      box(c, 48, 106, 294 * (1 - fuseRatio), 8, fuseRatio > 0.65 ? red : gold, 4)

      pop(c, holder === 0 ? 'Sürükle, bırakıp atıl!' : 'Yakalanma, serbest kal!', 195, 552, 18, holder === 0 ? '#ff9470' : cream)

      colors.forEach((_, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i === holder ? '#ff8578' : i ? cream : gold, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + scores[i], x + 17, 623, 21, ink, 0)
      })
    },
    finish() {
      return {
        scores,
        unit: 'puan',
        message: passes
          ? 'Sıcak çaydanlığı ' + passes + ' kez devrettin, ' + scores[0] + ' puan topladın!'
          : 'Çay bahçesinde ' + scores[0] + ' puanla kurtuldun!',
      }
    },
  }
}
