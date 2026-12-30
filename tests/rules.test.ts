import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as fc from 'fast-check'
import { awards, champions, standings, random, shuffle } from '../src/engine.ts'
test('Puanlar sıralamayı ve kazanılan yıldızları belirler', async () => {
  await fc.assert(
    fc.property(fc.array(fc.integer({ min: 0, max: 200 }), { minLength: 4, maxLength: 4 }), (scores) => {
      const result = awards(scores)
      const order = standings(scores, [0, 0, 0, 0])
      assert.equal(scores[order[0]], Math.max(...scores))
      for (const i of order) {
        assert.equal(result[i], scores[i] ? (scores[i] === Math.max(...scores) ? 2 : 1) : 0)
      }
    }),
  )
})
test('Aynı tohumda aynı dağılım, her öğe bir kez', async () => {
  await fc.assert(
    fc.property(fc.integer(), fc.array(fc.integer()), (seed, items) => {
      const out = shuffle(items, random(seed))
      assert.deepEqual(out, shuffle(items, random(seed)))
      assert.deepEqual(out.toSorted(), items.toSorted())
    }),
  )
})

test('Eşitlikte tur galibiyeti belirler. Eşitlik bozulmazsa tüm liderler kürsüye çıkar', () => {
  assert.deepEqual(champions([8, 8, 9, 9], [2, 2, 3, 3]), [2, 3])
  assert.deepEqual(champions([8, 8, 9, 9], [2, 2, 3, 4]), [3])
  assert.deepEqual(champions([7, 7, 7, 7], [1, 1, 1, 1]), [0, 1, 2, 3])
})
