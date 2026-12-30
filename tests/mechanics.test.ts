import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as fc from 'fast-check'
import { games } from '../src/games.ts'
import { random, awards, type Input, type FX, type Match } from '../src/engine.ts'
import { balance } from '../src/games/tea.ts'
import { curve } from '../src/games/ball.ts'
import { leap } from '../src/games/roof.ts'
const dt = 1 / 120
function match(id: string, seed: number, hard = false) {
  const log: string[] = []
  const fx: FX = {
    sound: (s) => log.push(s),
    shake: (n) => log.push('shake' + n),
    say: (_x, _y, s) => log.push(s),
    burst: (_x, _y, color) => log.push(color),
  }
  const scene = games.find((g) => g.id === id)!.create(random(seed), hard, fx)
  return { scene, log }
}
function play(scene: Match, move?: (t: number, i: Input) => void) {
  const input: Input = { x: 195, y: 500, down: false, tilt: null }
  for (let frame = 0; frame < scene.duration * 120 && !scene.done?.(); frame++) {
    const wasDown = input.down
    move?.(frame * dt, input)
    if (!wasDown && input.down) scene.press?.(input.x, input.y)
    if (input.down) scene.move?.(input.x, input.y)
    if (wasDown && !input.down) scene.release?.(input.x, input.y)
    scene.update(dt, input)
  }
  return scene.finish()
}
test('İki zorlukta da 24 oyunun skorları sonlu ve aynı girdilerde tekrarlanabilir', async () => {
  await fc.assert(
    fc.property(fc.integer(), fc.boolean(), (seed, hard) => {
      for (const g of games) {
        const replay = () => {
          const { scene } = match(g.id, seed, hard)
          const result = play(scene, (t, i) => {
            i.x = 195 + 160 * Math.cos(t * 4)
            i.y = 380 + 240 * Math.cos(t * 5)
            i.down = t % 1.13 < 0.49
          })
          assert.deepEqual(scene.finish(), result)
          assert.equal(result.scores.length, 4)
          assert.ok(result.scores.every((k) => Number.isInteger(k) && k >= 0))
          return result
        }
        assert.deepEqual(replay(), replay())
      }
    }),
    { numRuns: 25, seed: 327 },
  )
})
test('Hareketsiz oyuncu 60 farklı düzenin hiçbirinde tek başına birinci olmuyor', () => {
  for (const g of games) {
    for (let seed = 0; seed < 60; seed++) {
      const { scores } = play(match(g.id, seed * 139783).scene)
      assert.ok(scores[0] <= Math.max(...scores.slice(1)), g.id + ' ' + seed)
      if (g.id === 'ball') assert.equal(scores[0], 0)
    }
  }
})
test('Falso uç noktayı değiştirmez, eğri iki yönde de çalışır', async () => {
  await fc.assert(
    fc.property(fc.integer({ min: 50, max: 340 }), fc.integer({ min: -96, max: 96 }), (x, bend) => {
      const s = { x, curve: bend, speed: 0.65 }
      assert.equal(curve(s, 0), 195)
      assert.equal(curve(s, 1), x)
      assert.equal(curve(s, 0.5), (195 + x) / 2 + bend)
    }),
  )
})
test('Tepside kuvvetler dengedeyken çay dökülmez, kontrol ters yöndeyken azalır', async () => {
  await fc.assert(
    fc.property(fc.integer({ min: 60, max: 100 }), (pct) => {
      const ok = { pos: 0, v: 0, fill: 1 },
        bad = { ...ok }
      for (let i = 0; i < 200; i++) {
        balance(ok, -pct / 100, pct / 100, dt)
        balance(bad, pct / 100, pct / 100, dt)
      }
      assert.equal(ok.fill, 1)
      assert.ok(bad.fill < 0.5 && bad.fill >= 0)
    }),
  )
})
test('Atlama mesafesi dolumla artar ve sınırı aşmaz', async () => {
  await fc.assert(
    fc.property(fc.nat(2000), fc.nat(2000), (a, b) => {
      const l = leap(a / 1000),
        h = leap((a + b) / 1000)
      assert.ok(l >= 70 && l <= h && h <= 254)
    }),
  )
})
test('Kısa atlayış düşürür, kontrollü atlayış puan getirir', () => {
  const a = play(match('roof', 729).scene, (t, i) => {
    i.down = t % 1.3 < 0.03
  })
  const b = play(match('roof', 729).scene, (t, i) => {
    i.down = t % 1.3 < 0.49
  })
  assert.equal(a.scores[0], 0)
  assert.ok(b.scores[0] >= 6)
})
test('Omuz atma ve suya düşen oyuncunun dalgası gerçekten tetiklenir', () => {
  const { scene, log } = match('duba', 7)
  play(scene, (t, i) => {
    i.down = t % 1.3 < 0.66
    i.x = 195 + 54 * Math.sin(t * 7)
    i.y = 350 + 71 * Math.cos(t * 5)
  })
  assert.ok(log.includes('jump') && log.includes('drop') && log.includes('hit'))
})
test('Dolmuşta ikinci etap gaz gerektirir. İki takımın yıldızları eşleşir', () => {
  for (let seed = 0; seed < 12; seed++) {
    const a = play(match('race', seed).scene),
      b = play(match('race', seed).scene, (t, i) => {
        i.down = true
        i.x = t > 10 && t < 24 ? 269 : 195
      })
    assert.equal(a.scores[0], 850)
    assert.ok(b.scores[0] > a.scores[0])
    const stars = awards(b.scores, b.teams)
    assert.equal(stars[0], stars[1])
    assert.equal(stars[2], stars[3])
    assert.equal(Math.max(...stars), 4)
  }
})
test('Aynı rotada fren kullanan takım yarışı kazanır, sürekli gazla kaybeder', () => {
  function drive(brake: boolean) {
    const { scene, log } = match('race', 10)
    let start = -1
    const { scores } = play(scene, (t, i) => {
      if (start < 0 && log.includes('whistle')) start = t
      const since = t - start
      const slowing = brake && ((since > 4.32 && since < 4.69) || (since > 7.23 && since < 7.58))
      i.down = true
      i.x = start >= 0 && since < 10.75 ? (slowing ? 87 : 298) : 195
    })
    return scores
  }
  const fast = drive(false),
    careful = drive(true)
  assert.equal(careful[0], 2550)
  assert.ok(careful[0] > careful[2])
  assert.ok(fast[0] < fast[2])
})
test('Köfte Ritmi, Bit Pazarı, Fenerci ve Kaptan Gaga aktif oyuncuya puan kazandırır', () => {
  const kofteRes = play(match('kofte', 42).scene, (t, i) => {
    const beat = Math.round(t / 0.94) * 0.94
    i.down = t > 1.5 && Math.abs(t - beat) < 0.04
  })
  assert.ok(kofteRes.scores[0] >= 4, 'kofte score ' + kofteRes.scores[0])

  const bitRes = play(match('bitpazari', 42).scene, (t, i) => {
    const local = t % 4
    if (local > 0.4 && local < 0.46) {
      i.x = 80
      i.y = 320
      i.down = true
    } else if (local > 1.0 && local < 1.06) {
      i.x = 195
      i.y = 536
      i.down = true
    } else {
      i.down = false
    }
  })
  assert.ok(bitRes.scores[0] >= 2, 'bitpazari score ' + bitRes.scores[0])

  const fenRes = play(match('fenerci', 42).scene, (t, i) => {
    i.down = true
    i.x = t < 0.1 ? 195 : t < 1.2 ? 95 : 195
    i.y = t < 0.1 ? 500 : 120
  })
  assert.ok(fenRes.scores[0] >= 2, 'fenerci score ' + fenRes.scores[0])

  const bossRes = play(match('boss', 42).scene, (t, i) => {
    if (t < 20) {
      i.down = true
      i.x = 195 + Math.sin(t * 2.5) * 110
      i.y = 340 + Math.cos(t * 2.1) * 90
    } else {
      i.x = 195 + Math.sin(t * 1.9) * 102
      i.y = 260
      i.down = t % 0.9 < 0.05
    }
  })
  assert.ok(bossRes.scores[0] >= 3, 'boss score ' + bossRes.scores[0])

  const hotRes = play(match('sicaktas', 42).scene, (t, i) => {
    i.down = t % 0.9 < 0.72
    i.x = 195 + Math.cos(t * 2.4) * 90
    i.y = 340 + Math.sin(t * 2.4) * 90
  })
  assert.ok(hotRes.scores[0] >= 8, 'sicaktas score ' + hotRes.scores[0])

  const photoRes = play(match('peynirde', 42).scene, (t, i) => {
    i.down = t < 0.55
    i.x = t < 0.04 ? 100 : 195
    i.y = t < 0.04 ? 240 : 345
  })
  assert.ok(photoRes.scores[0] >= 2, 'peynirde score ' + photoRes.scores[0])

  const tebRes = play(match('tebesir', 42).scene, (t, i) => {
    const phase = t % 2.4
    i.down = phase < 2.2
    if (phase < 0.04) {
      i.x = 195
      i.y = 400
    } else if (phase < 0.6) {
      i.x = 245
      i.y = 400
    } else if (phase < 1.1) {
      i.x = 245
      i.y = 350
    } else if (phase < 1.6) {
      i.x = 145
      i.y = 350
    } else {
      i.x = 145
      i.y = 460
    }
  })
  assert.ok(tebRes.scores[0] >= 3, 'tebesir score ' + tebRes.scores[0])

  const iskRes = play(match('iskele', 42).scene, (t, i) => {
    const local = t % 4.5
    i.down = local > 0.3 && local < 0.38
    i.x = 320
    i.y = 530
  })
  assert.ok(iskRes.scores[0] >= 3, 'iskele score ' + iskRes.scores[0])

  const miskRes = play(match('misket', 42).scene, (t, i) => {
    const local = t % 4.5
    i.down = local > 0.2 && local < 0.9
    if (local < 0.25) {
      i.x = 195
      i.y = 450
    } else {
      i.x = 195
      i.y = 528
    }
  })
  assert.ok(miskRes.scores[0] >= 1, 'misket score ' + miskRes.scores[0])

  const dondRes = play(match('dondurma', 42).scene, (t, i) => {
    i.x = 195
    i.y = 540
    // Tap near sin(swingPhase) == 0 crossings (every ~1.36s)
    i.down = Math.abs(Math.sin(t * 2.3)) < 0.08 && t % 1.2 < 0.06
  })
  assert.ok(dondRes.scores[0] >= 3, 'dondurma score ' + dondRes.scores[0])

  const halatRes = play(match('halat', 42).scene, (t, i) => {
    i.x = 195
    i.y = 540
    i.down = t % 0.34 < 0.04
  })
  assert.ok(halatRes.scores[0] > halatRes.scores[2], 'halat team win ' + halatRes.scores.join(','))
  const halatStars = awards(halatRes.scores, halatRes.teams)
  assert.equal(halatStars[0], halatStars[1])
  assert.equal(halatStars[2], halatStars[3])

  // Circling blindly meets stars by chance, so judge the middle of many layouts rather than one
  const tramp = Array.from({ length: 40 }, (_, seed) =>
    play(match('trambolin', seed).scene, (t, i) => {
      i.down = t % 0.9 < 0.65
      i.x = 195 + Math.cos(t * 2.8) * 95
      i.y = 340 + Math.sin(t * 2.8) * 95
    }).scores[0],
  ).sort((a, b) => a - b)
  assert.ok(tramp[20] >= 8, 'trambolin median ' + tramp[20])

  const kopruRes = play(match('kopru', 42).scene, (t, i) => {
    const step = Math.floor(t / 0.55)
    i.x = 54 + (step % 4) * 94
    i.y = 540
    i.down = t % 0.55 < 0.05
  })
  assert.ok(kopruRes.scores[0] >= 4, 'kopru score ' + kopruRes.scores[0])

  const cayRes = play(match('caydanlik', 42).scene, (t, i) => {
    i.down = t % 0.85 < 0.65
    i.x = 195 + Math.cos(t * 2.5) * 95
    i.y = 345 + Math.sin(t * 2.5) * 95
  })
  assert.ok(cayRes.scores[0] >= 3, 'caydanlik score ' + cayRes.scores[0])

  const sandalRes = play(match('sandal', 42).scene, (t, i) => {
    const step = Math.floor(t / 0.28)
    i.x = step % 2 === 0 ? 102 : 288
    i.y = 540
    i.down = t % 0.28 < 0.05
  })
  assert.ok(sandalRes.scores[0] >= 180, 'sandal score ' + sandalRes.scores[0])

  const karpuzRes = play(match('karpuz', 42).scene, (t, i) => {
    const local = t % 0.6
    i.down = local < 0.45
    i.x = 40 + (local / 0.45) * 310
    i.y = 310 + Math.sin(t * 5) * 70
  })
  assert.ok(karpuzRes.scores[0] >= 4, 'karpuz score ' + karpuzRes.scores[0])

  const firRes = play(match('firildak', 42).scene, (t, i) => {
    i.down = t % 0.9 < 0.7
    i.x = 195 + Math.cos(t * 2.2) * 55
    i.y = 340 + Math.sin(t * 2.2) * 55
  })
  assert.ok(firRes.scores[0] >= 6, 'firildak score ' + firRes.scores[0])
})
test('Hedefe insan hızında yönelen oyuncu botları yenebilir, ama her zaman değil', () => {
  for (const id of ['firildak', 'trambolin']) {
    let won = 0
    for (let seed = 0; seed < 60; seed++) {
      const { scene } = match(id, seed * 7919 + 3)
      const slip = random(seed + 99)
      const seen: number[][] = []
      let angle = 0
      const { scores } = play(scene, (t, i) => {
        const { n, d } = scene.snapshot!()
        const targets =
          id === 'firildak'
            ? (d[4] as { x: number; z: number }[]).flatMap((c) => [c.x, c.z])
            : [0, 1, 2, 3, 4, 5, 6].flatMap((k) => [n[24 + k * 3], n[25 + k * 3]])
        seen.push([n[0], n[1], ...targets])
        // A third of a second between decisions, each based on what was on screen 0.2 s earlier
        if ((seen.length - 1) % 40 === 0) {
          const [x, z, ...list] = seen[Math.max(0, seen.length - 25)]
          let best = Infinity
          for (let k = 0; k < list.length; k += 2) {
            const far = Math.hypot(list[k] - x, list[k + 1] - z)
            if (far < best) {
              best = far
              angle = Math.atan2(list[k + 1] - z, list[k] - x) + (slip() - 0.5) * 0.5
            }
          }
          if (id === 'firildak' && Math.hypot(x, z) > 100) angle = Math.atan2(-z, -x)
        }
        i.down = true
        i.x = t ? 195 + Math.cos(angle) * 60 : 195
        i.y = t ? 400 + Math.sin(angle) * 60 : 400
      })
      if (scores[0] >= Math.max(...scores.slice(1))) won++
    }
    assert.ok(won >= 15 && won <= 48, id + ' ' + won + '/60')
  }
})
