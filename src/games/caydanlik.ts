import { clamp, colors, dist, drag, drop, grab, pack, refill, solo, span, sticks, unpack, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

// 3D Hot-Potato Tag (Çaydanlık Bomba!) in an Istanbul Tea Garden!
export const caydanlik: Factory = (rng, hard, fx, { me, seats, only } = solo(fx)) => {
  const bot = (id: number) => seats[id] === 'bot'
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
    // A lone player starts with the kettle so that standing still can't win. Friends draw lots.
    holder = seats.filter((s) => s !== 'bot').length > 1 ? Math.floor(rng() * 4) : me,
    fuse = 4.6,
    fuseMax = 4.6,
    passLock = 0
  const passes = [0, 0, 0, 0]
  const stick = sticks()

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
      if (n > 10 && p.stun <= 0 && p.dash <= 0) {
        p.vx = (dx / n) * 340
        p.vy = (dy / n) * 340
        p.dash = 0.2
        p.moved = true
        only(seat).sound('jump')
      }
      drop(stick[seat])
    },
    update(dt, input) {
      t += dt
      fuse -= dt
      passLock = Math.max(0, passLock - dt)
      if (!input.down) drop(stick[me])

      // Kettle boils over -> BOOM!
      if (fuse <= 0) {
        const victim = players[holder]
        victim.stun = 1.0
        scores[holder] = Math.max(0, scores[holder] - 3)
        const at = view ? view.projectKettle(victim.x, victim.y, 40) : { x: 195, y: 340 }
        for (const p of players) {
          const hurt = p.id === holder
          const own = only(p.id)
          own.sound(hurt ? 'hit' : 'goal')
          own.shake(hurt ? 8 : 5)
          own.burst(at.x, at.y, hurt ? red : gold, hurt ? 18 : 14)
          own.say(195, 280, hurt ? 'ÇAYDANLIK PATLADI! -3' : 'PATLADI!', hurt ? red : gold)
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
        if (p.id !== holder && p.stun <= 0 && (bot(p.id) || p.moved)) {
          p.safeAcc += dt
          if (p.safeAcc >= 1.0) {
            p.safeAcc -= 1.0
            scores[p.id]++
          }
        }

        let { dx: mx, dy: my } = stick[p.id]
        if (bot(p.id)) {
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
        const spd = (!bot(p.id) ? 168 : hard ? 148 : 128) * holderBoost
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
            if (!bot(prev)) {
              passes[prev]++
              scores[prev] += 2
              const at = view ? view.projectKettle(o.x, o.y, 40) : { x: 195, y: 340 }
              only(prev).sound('goal')
              only(prev).shake(4)
              only(prev).burst(at.x, at.y, gold, 10)
              only(prev).say(195, 290, 'DEVRETTİN! +2', gold)
            }
            only(holder).sound('drop')
            only(holder).shake(5)
            only(holder).say(195, 290, 'SENDE! HEMEN AT!', red)
            break
          }
        }
      }
    },
    draw(c) {
      const top = Math.max(...scores)
      const leader = top > 0 ? scores.indexOf(top) : -1
      const fuseRatio = clamp(1 - fuse / fuseMax, 0, 1)
      view.drawKettle(c, { time: t, players, holder, fuseRatio, leader, me })

      const p = players[me]
      const { dx, dy } = stick[me]
      const tip = view.projectKettle(p.x, p.y, 62)
      pointer(c, clamp(tip.x, 22, 368), clamp(tip.y - 12, 110, 560))

      if (dist(dx, dy) > 4 && p.stun <= 0) {
        const k = 42 / Math.max(42, dist(dx, dy))
        oval(c, stick[me].x, stick[me].y, 40, 40, '#10182b88', 2, cream)
        oval(c, stick[me].x + dx * k, stick[me].y + dy * k, 17, 17, gold, 3)
      }

      box(c, 22, 74, 346, 48, ink, 14)
      label(
        c,
        holder === me ? 'ÇAYDANLIK SENDE! RAKİBE ÇARP (+2)!' : 'SICAK ÇAYDANLIKTAN KAÇ (+1/sn)!',
        195,
        92,
        13.5,
        holder === me ? '#ff8a6b' : gold,
        0,
      )
      box(c, 48, 106, 294, 8, '#263a63', 4)
      box(c, 48, 106, 294 * (1 - fuseRatio), 8, fuseRatio > 0.65 ? red : gold, 4)

      pop(c, holder === me ? 'Sürükle, bırakıp atıl!' : 'Yakalanma, serbest kal!', 195, 552, 18, holder === me ? '#ff9470' : cream)

      colors.forEach((_, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i === holder ? '#ff8578' : i === me ? gold : cream, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + scores[i], x + 17, 623, 21, ink, 0)
      })
    },
    snapshot: () => ({
      n: pack(players, ['x', 'y', 'vx', 'vy']),
      c: [t, fuse, fuseMax, ...pack(players, ['dash', 'stun'])],
      d: [holder, scores, passes],
    }),
    apply({ n, c, d }) {
      unpack(players, ['x', 'y', 'vx', 'vy'], n)
      ;[t, fuse, fuseMax] = c
      unpack(players, ['dash', 'stun'], c, 3)
      holder = d[0] as number
      refill(scores, d[1])
      refill(passes, d[2])
    },
    own: (seat) => ({ n: span(seat * 4, 4), c: [3 + seat * 2] }),
    finish() {
      return {
        scores,
        unit: 'puan',
        message: passes[me]
          ? 'Sıcak çaydanlığı ' + passes[me] + ' kez devrettin, ' + scores[me] + ' puan topladın!'
          : 'Çay bahçesinde ' + scores[me] + ' puanla kurtuldun!',
      }
    },
  }
}
