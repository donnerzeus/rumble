import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as fc from 'fast-check'
import { games } from '../src/games.ts'
import { mute, random, type FX, type Input, type Seat } from '../src/engine.ts'
import { blend, cues, guestRun, hostRun, localRun } from '../src/round.ts'
import type { Play, State } from '../src/net.ts'

const live = games.filter((g) => g.live)
const names = ['Barış', 'Erva', 'Deniz', 'Tavşan']
const idle = (): Input => ({ x: 0, y: 0, down: false, tilt: null })
const frame = 1 / 60

/** A host and one guest in seat `seat`, joined by JSON as they would be by the server. */
function table(id: string, seed: number, seat = 1, hard = false) {
  const g = games.find((x) => x.id === id)!
  const seats: Seat[] = ['local', 'bot', 'bot', 'bot']
  seats[seat] = 'remote'
  const heard: string[] = []
  const ear: FX = { ...mute, sound: (s) => heard.push(s), say: (_x, _y, s) => heard.push(s) }
  const fx = cues(0, seats, mute)
  const scene = g.create(random(seed), hard, fx.everyone, { me: 0, seats, names, only: fx.only })
  const copy = g.create(random(seed), hard, mute, { me: seat, seats, names, only: () => mute })
  const sent: State[] = []
  let size = 0
  const host = hostRun(scene, idle(), seats, seed, fx.take, (s) => {
    const wire = JSON.stringify(s)
    size = Math.max(size, wire.length)
    sent.push(JSON.parse(wire))
    guest.receive(JSON.parse(wire))
  })
  const guest = guestRun(copy, seat, ear, (m) => host.receive(seat, JSON.parse(JSON.stringify(m)) as Play))
  return { scene, copy, host, guest, seats, sent, heard, size: () => size }
}
function wiggle(t: ReturnType<typeof table>, i: number, seed: number) {
  const phase = i % 24
  const x = 195 + 90 * Math.cos(i / 17 + seed),
    y = 400 + 90 * Math.sin(i / 13)
  if (phase === 0) t.guest.touch('down', 195, 400)
  else if (phase < 14) t.guest.touch('move', x, y)
  else if (phase === 14) t.guest.touch('up', x, y)
}

test('Misafirin ekranı ev sahibinin maçına yakınsar, sonuçları aynıdır, mesajlar 16 KB sınırının altındadır', async () => {
  await fc.assert(
    fc.property(fc.integer(), fc.integer({ min: 1, max: 3 }), fc.boolean(), (seed, seat, hard) => {
      for (const g of live) {
        const t = table(g.id, seed, seat, hard)
        for (let i = 0; !t.host.over && i < 3000; i++) {
          wiggle(t, i, seed % 7)
          t.host.step(frame)
          t.guest.step(frame)
        }
        assert.ok(t.host.over, g.id)
        t.guest.settle()
        assert.deepEqual(t.copy.finish().scores, t.scene.finish().scores, g.id)
        const last = t.sent.at(-1)!
        const { n, c, d } = t.copy.snapshot!()
        const near = (a: number[], b: number[]) => a.every((v, i) => Math.abs(v - b[i]) < 0.01)
        assert.ok(near(n, last.n) && near(c, last.c), g.id + ' numbers')
        assert.deepEqual(JSON.parse(JSON.stringify(d)), last.d, g.id)
        assert.ok(t.size() < 4096, g.id + ' ' + t.size())
        // The ending is a result for the viewer, not for the host
        assert.equal(typeof t.copy.finish().message, 'string')
      }
    }),
    { numRuns: 12, seed: 41 },
  )
})
test('Uzaktaki oyuncunun parmağı kendi koltuğunu oynatır, botun koltuğunu oynatamaz', () => {
  for (const g of live) {
    const play = (acting: boolean) => {
      const t = table(g.id, 9, 1)
      // Four seconds: Misket Meydanı puts every marble back at 4.5
      for (let i = 0; i < 240; i++) {
        if (acting) wiggle(t, i, 1)
        t.host.step(frame)
        t.guest.step(frame)
      }
      return t.sent.at(-1)!
    }
    assert.notDeepEqual(play(true).n, play(false).n, g.id + ' remote seat reacts')
    const calm = table(g.id, 9, 1),
      poked = table(g.id, 9, 1)
    for (let i = 0; i < 300; i++) {
      calm.host.step(frame)
      if (i % 20 === 0) for (const k of ['down', 'move', 'up'] as const) poked.host.receive(2, { t: 'input', k, x: 250, y: 300 + i / 3, at: 0, q: 1 })
      poked.host.receive(1, { t: 'input', k: 'move', x: NaN, y: 1, at: 0, q: 1 })
      poked.host.step(frame)
    }
    assert.deepEqual(poked.sent, calm.sent, g.id + ' bot seat ignores')
  }
})
test('Düşen oyuncuyu bot devralır ve maç biter', () => {
  for (const g of live) {
    const t = table(g.id, 77)
    for (let i = 0; !t.host.over && i < 3000; i++) {
      if (i === 200) t.seats[1] = 'bot'
      if (i === 500) t.seats[1] = 'remote'
      t.host.step(frame)
    }
    assert.ok(t.host.over && t.scene.finish().scores.every(Number.isFinite), g.id)
  }
})
test('Ses ve yazılar yalnızca ilgili oyuncuya gider', () => {
  const t = table('sandal', 5)
  for (let i = 0; i < 260; i++) {
    if (i % 20 === 0) {
      const x = (i / 20) % 2 ? 288 : 102
      t.guest.touch('down', x, 540)
      t.guest.touch('up', x, 540)
    }
    t.host.step(frame)
    t.guest.step(frame)
  }
  assert.ok(t.heard.includes('step') && t.heard.some((s) => s.startsWith('TURBO')), t.heard.join())
  assert.ok(t.sent.flatMap((s) => s.e).every((e) => e[1] === 1))
})
test('Halatta gecikmeli dokunuş, oyuncunun gördüğü ana göre değerlendirilir', () => {
  const pull = (lag: number) => {
    const t = table('halat', 3)
    while (t.host.elapsed < 0.85 + lag) t.host.step(1 / 120)
    t.host.receive(1, { t: 'input', k: 'down', x: 195, y: 540, at: 0.85, q: 1 })
    t.host.step(1 / 120)
    return (t.scene.snapshot!().d[1] as number[])[1]
  }
  assert.equal(pull(0), 1)
  assert.equal(pull(0.25), 1)
})
test('İki takımda da insan varken botlar eşit çeker', () => {
  const seats: Seat[] = ['local', 'bot', 'remote', 'bot']
  const scene = games.find((g) => g.id === 'halat')!.create(random(1), false, mute, { me: 0, seats, names, only: () => mute })
  for (let i = 0; i < 1200; i++) scene.update(1 / 120, idle())
  assert.deepEqual(scene.finish().scores, [100, 100, 100, 100])
})
test('Ara kare iki uç arasında kalır, sıçrayan değerler kaydırılmaz', async () => {
  await fc.assert(
    fc.property(
      fc.array(fc.tuple(fc.integer({ min: -400, max: 400 }), fc.integer({ min: -400, max: 400 })), { minLength: 1 }),
      fc.double({ min: 0, max: 1, noNaN: true }),
      (pairs, k) => {
        const [a, b] = [0, 1].map((i) => ({ n: pairs.map((p) => p[i]), c: [], d: [] }))
        blend(a, b, k).n.forEach((v, i) => {
          const [x, y] = pairs[i]
          if (Math.abs(x - y) > 60) assert.equal(v, x)
          else assert.ok(v >= Math.min(x, y) - 1e-9 && v <= Math.max(x, y) + 1e-9)
        })
      },
    ),
  )
})
test('Ortak saatle geride kalan telefon, düzgün çalışanla aynı sonuca varır', () => {
  for (const g of games.filter((x) => !x.live)) {
    const play = (frames: number[]) => {
      let now = 0
      const scene = g.create(random(321), false, mute)
      const run = localRun(scene, idle(), () => now)
      for (let i = 0; !run.over && i < 5000; i++) {
        now += frames[i % frames.length]
        run.step(0)
      }
      return scene.finish().scores
    }
    assert.deepEqual(play([1 / 60]), play([1 / 60, 3, 0.4]), g.id)
  }
})

/** Runs a match over a network that delays every message by `lag` seconds each way. */
function delayed(id: string, seed: number, lag: number, predict: boolean) {
  const g = games.find((x) => x.id === id)!
  const seats: Seat[] = ['local', 'remote', 'bot', 'bot']
  const make = (me: number) => g.create(random(seed), false, mute, { me, seats, names, only: () => mute })
  const scene = make(0),
    copy = make(1)
  let now = 0
  const wire: { due: number; run: () => void }[] = []
  const post = (run: () => void) => void wire.push({ due: now + lag, run })
  const host = hostRun(scene, idle(), seats, seed, () => [], (s) => {
    const m = JSON.parse(JSON.stringify(s)) as State
    post(() => guest.receive(m))
  })
  const guest = guestRun(copy, 1, mute, (m) => post(() => host.receive(1, m)), predict ? make(1) : undefined, () => lag * 2)
  return {
    guest,
    host,
    at: (m: typeof scene) => {
      const { n } = m.snapshot!()
      return m.own!(1).n!.slice(0, 2).map((i) => n[i])
    },
    scene,
    copy,
    step() {
      now += frame
      while (wire[0]?.due <= now) wire.shift()!.run()
      host.step(frame)
      guest.step(frame)
    },
  }
}
test('Tahmin, kendi karakterindeki gecikmeyi siler ve ev sahibinden sapmaz', () => {
  for (const id of ['duba', 'caydanlik', 'firildak', 'sicaktas', 'peynirde', 'trambolin']) {
    const reaction = (predict: boolean) => {
      const a = delayed(id, 5, 0.06, predict),
        b = delayed(id, 5, 0.06, predict)
      for (let i = 0; i < 40; i++) {
        a.step()
        b.step()
      }
      a.guest.touch('down', 195, 400)
      a.guest.touch('move', 260, 400)
      for (let i = 1; i < 60; i++) {
        a.step()
        b.step()
        if (Math.abs(a.at(a.copy)[0] - b.at(b.copy)[0]) > 0.5) return i
      }
      return 60
    }
    const quick = reaction(true),
      slow = reaction(false)
    assert.ok(quick <= 5 && slow >= quick + 6, `${id} reacts after ${quick} frames, without prediction ${slow}`)
    // Where the guest draws itself now is where the host has it one trip later
    const t = delayed(id, 8, 0.06, true)
    const drawn: number[][] = [],
      real: number[][] = []
    for (let i = 0; i < 600; i++) {
      if (i % 40 === 0) t.guest.touch('down', 195, 400)
      if (i % 40 < 30) t.guest.touch('move', 195 + 60 * Math.cos(i / 25), 400 + 60 * Math.sin(i / 25))
      if (i % 40 === 30) t.guest.touch('up', 195, 400)
      t.step()
      drawn.push(t.at(t.copy))
      real.push(t.at(t.scene))
    }
    const off = drawn.slice(60, 590).map((p, i) => Math.hypot(p[0] - real[i + 64][0], p[1] - real[i + 64][1])).sort((x, y) => x - y)
    const middle = off[Math.floor(off.length / 2)]
    const rough = off[Math.floor(off.length * 0.9)]
    if (process.env.SHOW) console.log(id, 'median', middle.toFixed(1), '90%', rough.toFixed(1))
    assert.ok(middle < 8 && rough < 40, id + ' error ' + middle + ' / ' + rough)
  }
})
