import { colors, type Factory } from '../engine.ts'
import { box, cream, face, gold, ink, label, pop } from '../art.ts'
import { view } from '../three/index.ts'

// Directions: 0=North, 1=East, 2=South, 3=West
const dr = [-1, 0, 1, 0]
const dc = [0, 1, 0, -1]
const opp = [2, 3, 0, 1]

function openings(kind: 'I' | 'L', rot: number) {
  const base = kind === 'I' ? [0, 2] : [0, 1]
  return base.map((d) => (d + rot) % 4)
}

export const hortum: Factory = (rng, hard, fx) => {
  const scores = [0, 0, 0, 0]
  let t = 0,
    solvedCount = 0,
    extinguished = 0
  let cells: { kind: 'I' | 'L'; rot: number; wet: boolean }[] = []

  const botClocks = [0, 3.2 + rng() * 1.4, 3.6 + rng() * 1.5, 4.0 + rng() * 1.6]

  function recomputeFlow() {
    for (const cell of cells) cell.wet = false
    // Water enters cell 0 from North (dir 0)
    if (!openings(cells[0].kind, cells[0].rot).includes(0)) return false
    const queue = [0]
    cells[0].wet = true
    let reachedExit = false
    for (let h = 0; h < queue.length; h++) {
      const idx = queue[h]
      const r = Math.floor(idx / 4),
        c = idx % 4
      const outs = openings(cells[idx].kind, cells[idx].rot)
      if (idx === 15 && outs.includes(2)) reachedExit = true
      for (const dir of outs) {
        const nr = r + dr[dir],
          nc = c + dc[dir]
        if (nr < 0 || nr >= 4 || nc < 0 || nc >= 4) continue
        const ni = nr * 4 + nc
        if (!cells[ni].wet && openings(cells[ni].kind, cells[ni].rot).includes(opp[dir])) {
          cells[ni].wet = true
          queue.push(ni)
        }
      }
    }
    return reachedExit
  }

  function generateBoard() {
    // Build a guaranteed solvable monotone path from (0,0) [enter N] to (3,3) [exit S]
    const moves: ('R' | 'D')[] = ['R', 'R', 'R', 'D', 'D', 'D']
    for (let i = moves.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      ;[moves[i], moves[j]] = [moves[j], moves[i]]
    }
    const path: [number, number][] = [[0, 0]]
    let r = 0,
      c = 0
    for (const mv of moves) {
      if (mv === 'R') c++
      else r++
      path.push([r, c])
    }
    cells = Array.from({ length: 16 }, () => ({
      kind: rng() < 0.45 ? 'I' : 'L',
      rot: Math.floor(rng() * 4),
      wet: false,
    }))
    // Assign exact connecting pipe types along the guaranteed path, then scramble 2–3 key tiles!
    for (let i = 0; i < path.length; i++) {
      const [pr, pc] = path[i]
      const inDir = i === 0 ? 0 : path[i - 1][0] < pr ? 0 : 3
      const outDir = i === path.length - 1 ? 2 : path[i + 1][0] > pr ? 2 : 1
      const isStraight = (inDir + 2) % 4 === outDir
      const kind: 'I' | 'L' = isStraight ? 'I' : 'L'
      let solvedRot = 0
      for (let rot = 0; rot < 4; rot++) {
        const ops = openings(kind, rot)
        if (ops.includes(inDir) && ops.includes(outDir)) {
          solvedRot = rot
          break
        }
      }
      // Scramble a handful of path tiles so each puzzle is brisk & solvable in 3-5 taps!
      const scramble = i === 0 || i === path.length - 1 || rng() < (hard ? 0.65 : 0.45)
      cells[pr * 4 + pc] = {
        kind,
        rot: scramble ? (solvedRot + 1 + Math.floor(rng() * 3)) % 4 : solvedRot,
        wet: false,
      }
    }
    // Guarantee puzzle does not start pre-solved
    if (recomputeFlow()) {
      cells[0].rot = (cells[0].rot + 1) % 4
      recomputeFlow()
    }
  }
  generateBoard()

  return {
    duration: 18,
    press(x, y) {
      if (extinguished > 0) return
      const col = Math.floor((x - (195 - 152)) / 76)
      const row = Math.floor((y - (344 - 152)) / 76)
      if (col < 0 || col > 3 || row < 0 || row > 3) return
      const idx = row * 4 + col
      cells[idx].rot = (cells[idx].rot + 1) % 4
      fx.sound('click')
      if (recomputeFlow()) {
        solvedCount++
        scores[0] += 4
        extinguished = 0.85
        fx.sound('win')
        fx.burst(309, 510, '#58ecff', 14)
        fx.say(195, 290, 'YANGIN SÖNDÜ! +4', gold)
      }
    },
    update(dt) {
      t += dt
      if (extinguished > 0) {
        extinguished = Math.max(0, extinguished - dt)
        if (extinguished === 0) generateBoard()
      }
      for (let b = 1; b < 4; b++) {
        botClocks[b] -= dt
        if (botClocks[b] <= 0) {
          scores[b] += 4
          botClocks[b] = (hard ? 3.2 : 4.4) + rng() * 1.6
        }
      }
    },
    draw(c) {
      view.drawPipes(c, { time: t, cells, extinguished })
      // Subtle pulsing golden guide ring on inlet pipe (0,0) when not yet connected to hydrant!
      if (!cells[0].wet && extinguished <= 0) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 9)
        box(c, 45, 194, 72, 72, '', 12, 3 + pulse * 2.5, gold)
      }
      box(c, 22, 74, 346, 44, ink, 14)
      label(c, 'BORULARA DOKUN, YANGINI SÖNDÜR!', 195, 96, 14.5, gold, 0)
      pop(c, extinguished > 0 ? 'SÖNDÜ! YENİ HAT GELİYOR!' : 'Döndürmek için boruya dokun', 195, 558, 18, extinguished > 0 ? '#68f2ff' : cream)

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
        message: solvedCount
          ? solvedCount + ' yangını söndürdün, mahalleyi kurtardın!'
          : 'Su hortumunu birleştiremedin, mahalle ıslandı!',
      }
    },
  }
}
