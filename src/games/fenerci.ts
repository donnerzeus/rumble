import { clamp, dist, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, oval, pointer, pop, red } from '../art.ts'
import { view } from '../three/index.ts'

export const fenerci: Factory = (rng, hard, fx) => {
  const crates = [
    { x: 112, y: 392 },
    { x: 278, y: 368 },
    { x: 128, y: 256 },
    { x: 266, y: 244 },
  ]
  const couriers = [
    { id: 0, x: 195, y: 504, vx: 0, vy: 0, stun: 0, carrying: true, delivered: false },
    { id: 2, x: 108, y: 504, vx: 0, vy: 0, stun: 0, carrying: true, delivered: false },
    { id: 3, x: 282, y: 504, vx: 0, vy: 0, stun: 0, carrying: false, delivered: false },
  ]
  const parcels = [
    { x: 195, y: 504, carrier: 0, delivered: false },
    { x: 108, y: 504, carrier: 2, delivered: false },
  ]
  const scores = [0, 0, 0, 0]
  let t = 0,
    ax = 0,
    ay = 0,
    dx = 0,
    dy = 0,
    beamX = 195,
    beamY = 300,
    beamVx = 0,
    beamVy = 0,
    alert = false,
    beamCool = 0,
    deliveredCount = 0

  const beamR = hard ? 64 : 56
  const goalY = 162

  function hidden(x: number, y: number) {
    return crates.some((cr) => Math.abs(x - cr.x) < 34 && y > cr.y - 6 && y < cr.y + 42)
  }

  return {
    duration: 18,
    done: () => deliveredCount >= 2,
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
      beamCool = Math.max(0, beamCool - dt)
      if (!input.down) dx = dy = 0

      // Fenerci spotlight sweeps intelligently toward the nearest exposed moving courier
      const visibleTargets = couriers.filter((q) => !q.delivered && q.stun <= 0 && !hidden(q.x, q.y))
      const focus = visibleTargets.sort((a, b) => a.y - b.y)[0]
      const patrolX = 195 + Math.sin(t * (hard ? 1.9 : 1.45)) * 112
      const patrolY = 305 + Math.cos(t * 1.15) * 105
      const tx = focus && t > 0.7 ? focus.x * 0.65 + patrolX * 0.35 : patrolX
      const ty = focus && t > 0.7 ? focus.y * 0.65 + patrolY * 0.35 : patrolY
      const chase = hard ? 3.2 : 2.35
      beamVx += ((tx - beamX) * chase - beamVx * 2.8) * dt
      beamVy += ((ty - beamY) * chase - beamVy * 2.8) * dt
      beamX = clamp(beamX + beamVx * dt, 62, 328)
      beamY = clamp(beamY + beamVy * dt, 165, 495)
      alert = false

      for (const p of couriers) {
        if (p.stun > 0) {
          p.stun = Math.max(0, p.stun - dt)
          p.vx *= 0.85
          p.vy *= 0.85
          continue
        }
        let mx = 0,
          my = 0
        if (p.id === 0) {
          mx = dx
          my = dy
        } else if (!p.delivered) {
          // Bot courier AI: Frog advances with package, Bunny lures spotlight or grabs dropped packages!
          const loose = parcels.find((par) => !par.delivered && par.carrier < 0)
          const nearBeam = dist(p.x - beamX, p.y - beamY) < beamR + 34
          if (p.id === 3 && !p.carrying && !loose) {
            mx = (beamX > 195 ? 115 : 275) - p.x
            my = 320 + Math.sin(t * 2.4) * 75 - p.y
          } else if (!p.carrying && loose) {
            mx = loose.x - p.x
            my = loose.y - p.y
          } else if (nearBeam) {
            const safeCrate = crates.slice().sort((a, b) => dist(p.x - a.x, p.y - a.y) - dist(p.x - b.x, p.y - b.y))[0]
            mx = safeCrate.x - p.x
            my = safeCrate.y + 22 - p.y
          } else {
            mx = (p.id === 2 ? 120 : 270) + Math.sin(t * 2 + p.id) * 35 - p.x
            my = goalY - 12 - p.y
          }
        }
        const n = Math.max(22, dist(mx, my))
        const speed = p.carrying ? (p.id === 0 ? 126 : hard ? 104 : 92) : p.id === 0 ? 154 : 124
        p.vx = dist(mx, my) > 5 ? (mx / n) * speed : 0
        p.vy = dist(mx, my) > 5 ? (my / n) * speed : 0
        p.x = clamp(p.x + p.vx * dt, 58, 332)
        p.y = clamp(p.y + p.vy * dt, 148, 522)

        // Avoid walking straight through crate interiors
        for (const cr of crates) {
          if (Math.abs(p.x - cr.x) < 34 && Math.abs(p.y - cr.y) < 22) {
            if (p.y >= cr.y) p.y = cr.y + 22
            else p.y = cr.y - 22
          }
        }

        // Pick up any dropped parcel nearby
        if (!p.carrying && !p.delivered) {
          for (const par of parcels) {
            if (!par.delivered && par.carrier < 0 && dist(p.x - par.x, p.y - par.y) < 34) {
              par.carrier = p.id
              p.carrying = true
              if (p.id === 0) {
                fx.sound('goal')
                fx.say(p.x, p.y - 30, 'Paket sende!', gold)
              }
              break
            }
          }
        }

        // Caught in the Fenerci spotlight!
        if (beamCool <= 0 && !p.delivered && !hidden(p.x, p.y) && dist(p.x - beamX, p.y - beamY) < beamR - 6) {
          alert = true
          beamCool = 0.85
          p.stun = 1.05
          scores[1] += 3
          if (p.carrying) {
            const par = parcels.find((q) => q.carrier === p.id)
            if (par) {
              par.carrier = -1
              par.x = clamp(p.x + (rng() - 0.5) * 44, 74, 316)
              par.y = clamp(p.y + 48, 220, 495)
            }
            p.carrying = false
          }
          p.y = clamp(p.y + 56, 220, 515)
          if (p.id === 0) {
            fx.shake(7)
            fx.sound('hit')
            const at = view ? view.projectAlley(p.x, p.y) : { x: p.x, y: p.y }
            fx.burst(at.x, at.y, red, 10)
            fx.say(195, 290, 'IŞIKTA KALDIN!', red)
          }
        }

        // Deliver package at top gate!
        if (p.carrying && p.y <= goalY) {
          const par = parcels.find((q) => q.carrier === p.id)
          if (par) {
            par.delivered = true
            par.carrier = -1
            par.x = 165 + deliveredCount * 60
            par.y = 148
          }
          p.carrying = false
          p.delivered = true
          deliveredCount++
          scores[p.id] += 8
          fx.sound('win')
          const at = view ? view.projectAlley(p.x, p.y) : { x: p.x, y: p.y }
          fx.burst(at.x, at.y, gold, 14)
          if (p.id === 0) fx.say(195, 250, 'PAKET ULAŞTI! +8', gold)
        }
      }

      // Sync carried parcel coordinates & award small progress points for active couriers
      for (const par of parcels) {
        if (par.carrier >= 0) {
          const holder = couriers.find((q) => q.id === par.carrier)!
          par.x = holder.x
          par.y = holder.y
        }
      }
    },
    draw(c) {
      view.drawAlley(c, { time: t, couriers, parcels, crates, beamX, beamY, beamR, alert })
      const me = couriers[0]
      const tip = view.projectAlley(me.x, me.y, 64)
      pointer(c, clamp(tip.x, 22, 368), clamp(tip.y - 14, 105, 560))

      if (dist(dx, dy) > 4 && me.stun <= 0) {
        const k = 42 / Math.max(42, dist(dx, dy))
        oval(c, ax, ay, 40, 40, '#10182b88', 2, cream)
        oval(c, ax + dx * k, ay + dy * k, 17, 17, gold, 3)
      }

      box(c, 24, 74, 342, 44, ink, 14)
      label(
        c,
        'TESLİMAT: ' + deliveredCount + '/2   •   ' + (me.carrying ? 'KAPIDAN GEÇ!' : 'PAKETİ KAP!'),
        195,
        96,
        16,
        deliveredCount >= 2 ? '#76f268' : gold,
        0,
      )

      const isHidden = hidden(me.x, me.y)
      if (alert) pop(c, 'FENER YAKALADI!', 195, 544, 20, '#ff785c')
      else if (isHidden) pop(c, 'GİZLENDİN! (GÜVENDE)', 195, 544, 19, '#76f268')
      else
        pop(
          c,
          me.stun > 0
            ? 'Sersemledin!'
            : me.carrying
              ? 'Kasaların arkasına saklan!'
              : 'Düşen paketi al ya da oyala!',
          195,
          544,
          18,
          cream,
        )

      for (let i = 0; i < 4; i++) {
        const x = 53 + i * 95
        box(c, x - 40, 602, 80, 48, ink, 14, 3)
        box(c, x - 40, 598, 80, 47, i === 0 ? gold : i === 1 ? '#b8e8ff' : cream, 14, 3)
        face(c, i, x - 17, 623, 16)
        label(c, '' + scores[i], x + 17, 623, 21, ink, 0)
      }
    },
    finish() {
      const out = [...scores]
      // Progress bonus for couriers who advanced up the alley (only if they moved from start)
      for (const p of couriers) {
        const climb = Math.max(0, Math.floor((504 - p.y) / 68))
        if (!p.delivered && climb > 0) out[p.id] += climb
      }
      if (deliveredCount >= 2) {
        for (const p of couriers) out[p.id] += 4
      } else {
        out[1] += 4
      }
      return {
        scores: out,
        unit: 'puan',
        message:
          deliveredCount >= 2
            ? 'İki paket de ulaştı, kuryeler kazandı!'
            : 'Fenerci sokakta geçit vermedi! ' + out[0] + ' puan aldın.',
      }
    },
  }
}
