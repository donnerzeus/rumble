import { shuffle, clamp, type Factory } from '../engine.ts'
import { box, face, ink, cream, red, gold, poly, line, label } from '../art.ts'
import { view } from '../three/index.ts'

const foods = ['Elma', 'Balık', 'Limon', 'Karpuz', 'Muz', 'Peynir', 'Patlıcan', 'Kiraz', 'Havuç']

export const pazar: Factory = (rng, hard, fx) => {
  const rounds = 3,
    len = 5,
    preview = hard ? 1.45 : 1.95
  let t = 0,
    round = -1,
    local = 0,
    map: number[] = [],
    order: number[] = [],
    picked: number[] = [],
    lock = -1,
    bad = -1,
    streak = 0
  const scores = [0, 0, 0, 0]
  let plans: { at: number; bot: number; ok: boolean }[] = []
  function next() {
    round++
    map = shuffle(
      foods.map((_, i) => i),
      rng,
    )
    order = shuffle(map, rng).slice(0, hard ? 3 : 2)
    picked = []
    bad = -1
    streak = 0
    lock = -1
    plans = [1, 2, 3].flatMap((bot) =>
      order.map((_, j) => ({
        bot,
        at: preview + 0.35 + j * (0.5 + rng() * 0.52) + rng() * 0.58,
        ok: rng() < (hard ? 0.84 : 0.64),
      })),
    )
  }
  next()
  const spin = () =>
    round === 0 ? 0 : (((round === 1 ? 1 : -1) * Math.PI) / 2) * clamp((local - preview) / 0.46, 0, 1)
  function location(i: number) {
    const x = (i % 3) * 109 - 109,
      y = Math.floor(i / 3) * 109 - 109,
      a = spin()
    return [195 + x * Math.cos(a) - y * Math.sin(a), 349 + x * Math.sin(a) + y * Math.cos(a)]
  }
  return {
    duration: rounds * len,
    update(dt) {
      t += dt
      local = t % len
      if (Math.floor(t / len) > round && round < rounds - 1) next()
      for (const p of plans)
        if (local >= p.at) {
          if (p.ok) scores[p.bot] += 2
          p.at = Infinity
        }
      if (lock <= local) bad = -1
    },
    press(x, y) {
      if (local < preview + (round ? 0.46 : 0) || local < lock || streak === order.length) return
      const id = map.findIndex((_, i) => {
        const [px, py] = location(i)
        return Math.abs(x - px) < 51 && Math.abs(y - py) < 51
      })
      if (id < 0 || picked.includes(id)) return
      if (map[id] === order[streak]) {
        picked.push(id)
        streak++
        scores[0] += 2
        fx.sound('goal')
        fx.burst(x, y, gold)
        fx.say(x, y, '+2')
      } else {
        bad = id
        lock = local + 0.48
        fx.shake(6)
        fx.sound('hit')
        scores[0] = Math.max(0, scores[0] - 1)
        fx.say(x, y, '-1', red)
      }
    },
    draw(c) {
      const show = local < preview
      const rotating = round > 0 && local >= preview && local < preview + 0.46
      view.drawBazaar(c, {
        time: t,
        map,
        order,
        picked,
        bad,
        show,
        spin: spin(),
        hard,
        rotating,
      })
      label(c, round + 1 + '/3', 62, 138, 19, ink, 0)
      if (rotating) {
        box(c, 163, 317, 64, 64, '#10182bd0', 32, 3, gold)
        label(c, round === 1 ? '↻' : '↺', 195, 350, 40, gold, 0)
      }
      order.forEach((_, j) => {
        const x = hard ? 129 + j * 82 : 160 + j * 99
        if (j < streak) line(c, [x + 1, 139, x + 10, 150, x + 30, 122], '#1ca748', 7)
        if (j === streak && !show) poly(c, [x - 7, 165, x + 7, 165, x, 158], red, 2)
      })
      const note = show
        ? 'Yerlerini ezberle!'
        : streak === order.length
          ? 'Sipariş tamam!'
          : bad >= 0
            ? 'O ' + foods[map[bad]].toLocaleLowerCase('tr') + '!'
            : rotating
              ? 'Tezgâh dönüyor!'
              : foods[order[streak]] + ' nerede?'
      box(c, 22, 529, 346, 55, ink, 14)
      label(c, note, 195, 555, 21, gold, 0)
      box(c, 33, 575, 324 * (1 - local / len), 4, cream, 2)
      scores.forEach((s, i) => {
        const x = 53 + i * 95
        box(c, x - 40, 603, 80, 48, ink, 14, 3)
        box(c, x - 40, 599, 80, 47, i ? cream : gold, 14, 3)
        face(c, i, x - 17, 624, 16)
        label(c, '' + s, x + 17, 624, 21, ink, 0)
      })
    },
    finish() {
      return {
        scores,
        unit: 'puan',
        message:
          scores[0] === rounds * (hard ? 6 : 4)
            ? 'Tek bir yanlışın bile yok!'
            : 'Üç siparişte ' + scores[0] + ' puan topladın.',
      }
    },
  }
}
