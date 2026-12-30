import { W, H } from './engine.ts'
export type C = CanvasRenderingContext2D
export const ink = '#10182b',
  cream = '#fff9e9',
  gold = '#ffdc29',
  red = '#ff4035',
  blue = '#009bd9'
export function paint(c: C, col: string, l = 0, edge = ink) {
  if (col) {
    c.fillStyle = col
    c.fill()
  }
  if (l) {
    c.lineWidth = l
    c.strokeStyle = edge
    c.stroke()
  }
}
export function box(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  col: string,
  r = 0,
  l = 0,
  edge = ink,
) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  paint(c, col, l, edge)
}
export function oval(c: C, x: number, y: number, w: number, h: number, col: string, l = 0, edge = ink) {
  c.beginPath()
  c.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
  paint(c, col, l, edge)
}
export function arc(c: C, x: number, y: number, r: number, a: number, b: number, col: string, l: number) {
  c.beginPath()
  c.arc(x, y, r, a, b)
  paint(c, '', l, col)
}
export function line(c: C, points: number[], col: string, l: number) {
  c.beginPath()
  c.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  paint(c, '', l, col)
}
export function poly(c: C, points: number[], col: string, l = 0, edge = ink) {
  c.beginPath()
  c.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  c.closePath()
  paint(c, col, l, edge)
}
export function label(
  c: C,
  s: string,
  x: number,
  y: number,
  z = 18,
  col = cream,
  outline = 4,
  align: CanvasTextAlign = 'center',
) {
  c.font = '1000 ' + z + 'px "Nunito Variable", sans-serif'
  c.textAlign = align
  c.textBaseline = 'middle'
  if (outline) {
    c.lineWidth = outline
    c.strokeStyle = ink
    c.strokeText(s, x, y)
  }
  c.fillStyle = col
  c.fillText(s, x, y)
}
export function pop(c: C, s: string, x: number, y: number, z = 23, col = gold) {
  c.save()
  c.translate(x, y)
  c.rotate(-0.052)
  label(c, s, 0, 2, z, ink, 6)
  label(c, s, 0, 0, z, col, 5)
  c.restore()
}
export function star(c: C, x: number, y: number, r: number, col = gold) {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5
    const d = i % 2 ? 0.55 * r : r
    pts.push(x + Math.sin(a) * d, y - Math.cos(a) * d)
  }
  poly(c, pts, col, r * 0.16)
}
export function gradient(c: C, a: string, b: string, y = 0, h = H) {
  const g = c.createLinearGradient(0, y, 0, y + h)
  g.addColorStop(0, a)
  g.addColorStop(1, b)
  c.fillStyle = g
  c.fillRect(0, y, W, h)
}
let actors: HTMLImageElement, covers: HTMLImageElement
export async function loadArt() {
  covers = new Image()
  covers.src = new URL('./artwork/oyunlar.webp', import.meta.url).href
  actors = new Image()
  actors.src = new URL('./artwork/ekip.webp', import.meta.url).href
  await Promise.all([actors.decode(), covers.decode()])
}
// Each frame's own feet are the anchor, so large ears and headbands don't cause jitter.
const frames = [
  [
    [15, 24, 265, 288],
    [342, 28, 275, 282],
    [650, 28, 275, 282],
    [948, 34, 290, 272],
  ],
  [
    [39, 330, 236, 290],
    [352, 327, 251, 293],
    [656, 330, 260, 289],
    [952, 343, 281, 258],
  ],
  [
    [39, 645, 226, 283],
    [352, 644, 231, 285],
    [674, 648, 229, 277],
    [953, 646, 280, 267],
  ],
  [
    [43, 943, 222, 306],
    [363, 944, 222, 305],
    [665, 945, 241, 302],
    [956, 957, 280, 284],
  ],
]
const portraits = [
  [75, 24, 204, 167],
  [87, 330, 174, 152],
  [82, 647, 181, 155],
  [80, 946, 179, 190],
]
export function face(c: C, id: number, x: number, y: number, r: number) {
  const [sx, sy, w, h] = portraits[id]
  const scale = (2.35 * r) / Math.max(w, h)
  c.drawImage(
    actors,
    sx,
    sy,
    w,
    h,
    x - (w * scale) / 2,
    y - (h * scale) / 2 - (id === 3 ? r * 0.18 : 0),
    w * scale,
    h * scale,
  )
}
export function runner(
  c: C,
  id: number,
  x: number,
  y: number,
  r: number,
  t: number,
  dir = 1,
  ouch = false,
  action: 'stand' | 'run' | 'air' = 'run',
) {
  const beat = t * 3.8 + id * 0.16
  const step = action === 'run' && t > 0
  const frame = ouch ? 3 : action === 'air' ? 2 : step ? 1 + (Math.floor(beat * 2) % 2) : 0
  const [sx, sy, w, h] = frames[id][frame]
  const height = r * (id === 3 ? 3.52 : 3.27)
  const width = (height * w) / h
  const lift = step ? Math.abs(Math.sin(beat * 2 * Math.PI)) * r * 0.17 : 0
  c.save()
  c.translate(x, y + r - lift)
  c.scale(dir, 1)
  c.rotate(ouch ? Math.sin(t * 19) * 0.25 : action === 'air' ? -0.16 : 0)
  const shift = frame === 0 && id === 0 ? -0.11 : frame === 0 && id === 1 ? -0.075 : 0
  c.drawImage(actors, sx, sy, w, h, (shift - 0.5) * width, -height, width, height)
  c.restore()
}
export function pointer(c: C, x: number, y: number) {
  poly(c, [x - 10, y - 10, x + 10, y - 10, x, y], gold, 2.5)
  label(c, 'SEN', x, y - 21, 13, gold, 3)
}
export function pad(c: C, x: number, y: number, w: number, s: string, col = gold, active = false) {
  box(c, x - w / 2, y - 22, w, 50, ink, 16)
  box(c, x - w / 2, y - 24 + (active ? 5 : 0), w, 47, col, 15, 3)
  label(c, s, x, y + (active ? 5 : 0), 17, ink, 0)
}

export function cover(c: C, index: number) {
  if (index < 6) {
    const y = [3, 387, 771][Math.floor(index / 2)]
    c.drawImage(covers, (index % 2) * 673 + 4, y, 665, 376, 0, 0, c.canvas.width, c.canvas.height)
    return
  }
  const w = c.canvas.width,
    h = c.canvas.height
  c.save()
  c.scale(w / 665, h / 376)
  c.lineJoin = c.lineCap = 'round'
  if (index === 6) {
    // Köfte Ritmi cover: warm charcoal mangal glow + frog chef & cheeky cat + flying köftes
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#ff8e2b')
    g.addColorStop(0.55, '#ff4d2e')
    g.addColorStop(1, '#5e1a24')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    for (let i = 0; i < 12; i++) {
      poly(c, [332, 220, i * 68 - 40, 0, i * 68 + 10, 0], '#ffe87836')
    }
    for (let i = 0; i < 10; i++) box(c, i * 70 - 10, -10, 70, 58, i % 2 ? red : cream, 16, 4)
    box(c, 55, 250, 555, 136, '#39465c', 22, 6)
    box(c, 78, 266, 509, 44, '#ff591a', 12, 4)
    for (let x = 104; x <= 560; x += 38) line(c, [x, 262, x, 314], ink, 6)
    runner(c, 2, 468, 232, 62, 0.25, -1, false, 'run')
    runner(c, 0, 178, 254, 64, 0.4, 1, false, 'air')
    for (const [kx, ky, rot] of [
      [295, 128, -0.35],
      [388, 96, 0.28],
      [345, 185, 0.15],
    ]) {
      c.save()
      c.translate(kx, ky)
      c.rotate(rot)
      oval(c, 0, 0, 46, 22, '#9e3c1f', 5)
      for (const sx of [-18, 0, 18]) line(c, [sx, -16, sx, 16], ink, 5)
      c.restore()
    }
    star(c, 235, 96, 20, gold)
    star(c, 452, 118, 16, cream)
  } else if (index === 7) {
    // Bit Pazarı cover: turquoise-gold bazaar + glowing star crate + giant red spring boxing glove + bunny
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#1fa5ef')
    g.addColorStop(0.55, '#6ce0ff')
    g.addColorStop(1, '#ffe082')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    for (let i = 0; i < 10; i++) box(c, i * 70 - 10, -10, 70, 56, i % 2 ? '#ff4639' : gold, 14, 4)
    box(c, 0, 272, 665, 110, '#a8582a', 0, 6)
    box(c, 68, 198, 168, 114, '#c7733e', 16, 6)
    box(c, 134, 198, 36, 114, gold, 4, 4)
    star(c, 152, 138, 42, gold)
    star(c, 98, 106, 18, cream)
    box(c, 424, 212, 164, 102, '#a8582a', 16, 6)
    line(c, [495, 212, 465, 178, 522, 154, 476, 128], '#dbe8f4', 10)
    oval(c, 472, 102, 56, 46, red, 6)
    oval(c, 444, 88, 18, 12, '#ff9988')
    runner(c, 3, 326, 266, 66, 0.3, 1, true, 'air')
  } else if (index === 8) {
    // Fenerci cover: moonlit Istanbul alley + golden spotlight cone + sneaky cat & frog + seagull guard
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#0a1433')
    g.addColorStop(0.65, '#1d2d61')
    g.addColorStop(1, '#314678')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    oval(c, 110, 80, 34, 34, '#fff2b0', 4)
    oval(c, 125, 72, 28, 28, '#101d45')
    poly(c, [510, 82, 115, 376, 445, 376], '#ffe8786e')
    oval(c, 280, 326, 138, 36, '#fff299aa', 5, gold)
    runner(c, 1, 524, 148, 52, 0.1, -1, false, 'stand')
    runner(c, 0, 268, 272, 62, 0.35, 1, false, 'run')
    box(c, 232, 122, 64, 48, '#d68b42', 8, 5)
    line(c, [264, 122, 264, 170], red, 8)
    box(c, 42, 224, 118, 108, '#9c542c', 12, 6)
    runner(c, 2, 118, 260, 48, 0.2, 1, false, 'stand')
  } else if (index === 9) {
    // Sıcak Taş! cover: turquoise-to-blazing-red İznik tiles + sweeping golden beam + leaping frog & cat
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#0f95e8')
    g.addColorStop(0.55, '#4ee0ff')
    g.addColorStop(1, '#096fb5')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    const tileCols = ['#36d1e8', '#ffbe1c', '#ff4229', '#36d1e8']
    for (let i = 0; i < 4; i++) {
      box(c, 44 + i * 148, 228, 134, 102, tileCols[i], 14, 6)
      box(c, 60 + i * 148, 242, 102, 74, '', 8, 4, cream)
    }
    line(c, [40, 220, 625, 255], ink, 26)
    line(c, [40, 220, 625, 255], '#ff6824', 16)
    oval(c, 332, 238, 26, 26, gold, 6)
    runner(c, 0, 178, 175, 62, 0.3, 1, false, 'air')
    runner(c, 2, 486, 228, 58, 0.2, -1, true, 'air')
    star(c, 245, 96, 18, gold)
  } else if (index === 10) {
    // Peynir De! cover: sunny Galata Tower + golden camera viewfinder + cat shoving seagull + pigeon
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#1aa0ee')
    g.addColorStop(0.65, '#8ee8ff')
    g.addColorStop(1, '#ffe6b8')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    // Galata Tower center backdrop
    box(c, 286, 98, 92, 195, '#f0be86', 8, 6)
    poly(c, [274, 102, 332, 18, 390, 102], '#22749c', 6)
    box(c, 0, 268, 665, 112, '#edd6aa', 0, 6)
    // Golden camera viewfinder brackets
    box(c, 152, 68, 360, 248, '#fff6a636', 22, 10, gold)
    box(c, 152, 68, 360, 248, '', 22, 3, ink)
    runner(c, 0, 315, 236, 68, 0.2, 1, false, 'run')
    runner(c, 1, 520, 248, 56, 0.4, 1, true, 'air')
    star(c, 204, 118, 22, gold)
    star(c, 466, 118, 18, cream)
  } else if (index === 11) {
    // Tebeşir Savaşı cover: sunny schoolyard painted chalk tiles + Cat & Frog + chalk burst
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#ffd466')
    g.addColorStop(0.5, '#ffefa8')
    g.addColorStop(1, '#d4c8b4')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    const palette = ['#ff4238', '#22b8f0', '#45cc52', '#ffcb18', '#e6dcd0']
    for (let r = 0; r < 3; r++) {
      for (let col = 0; col < 5; col++) {
        box(c, 42 + col * 118, 168 + r * 68, 108, 58, palette[(r * 3 + col) % palette.length], 10, 5)
      }
    }
    runner(c, 0, 184, 248, 66, 0.2, 1, false, 'run')
    runner(c, 2, 476, 232, 62, 0.35, -1, false, 'air')
    star(c, 326, 112, 26, gold)
    star(c, 272, 138, 14, '#ff4238')
    star(c, 386, 142, 14, '#22b8f0')
  } else if (index === 12) {
    // İskele Kapmaca cover: sparkling Bosphorus pier + 3 Turkish boats (Sandal, Motor, Vapur) + Cat & Seagull
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#1095eb')
    g.addColorStop(0.55, '#58ddff')
    g.addColorStop(1, '#086fb8')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    // Sandal (left), Motor (mid), Vapur (right)
    oval(c, 135, 224, 72, 32, '#e6422c', 6)
    oval(c, 332, 212, 86, 36, '#1a96d6', 6)
    box(c, 286, 152, 92, 52, cream, 10, 6)
    oval(c, 534, 222, 96, 38, cream, 6)
    box(c, 472, 148, 124, 62, cream, 12, 6)
    box(c, 514, 96, 38, 54, gold, 8, 5)
    box(c, 514, 96, 38, 16, ink, 6, 4)
    // Wooden pier foreground
    box(c, 0, 294, 665, 92, '#b86832', 0, 6)
    runner(c, 0, 164, 250, 60, 0.3, 1, false, 'air')
    runner(c, 1, 478, 258, 58, 0.1, -1, false, 'run')
    star(c, 135, 118, 22, gold)
  } else if (index === 13) {
    // Misket Meydanı cover: dusty courtyard bullseye + glossy swirling glass marbles + Bunny & Cat
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#f0be7a')
    g.addColorStop(1, '#c99452')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    oval(c, 332, 206, 220, 136, '#fff8e044', 8, cream)
    oval(c, 332, 206, 132, 82, '#38d2ff44', 7, '#38d2ff')
    oval(c, 332, 206, 58, 36, '#ffdc29aa', 6, gold)
    for (const [mx, my, col] of [
      [288, 202, '#ff3f34'],
      [368, 188, '#1fb4f0'],
      [340, 252, '#45cc52'],
      [226, 260, '#ffcb18'],
    ] as const) {
      oval(c, mx, my, 32, 32, col, 6)
      oval(c, mx - 10, my - 10, 10, 7, '#ffffffbb')
    }
    runner(c, 3, 118, 248, 62, 0.2, 1, false, 'run')
    runner(c, 0, 548, 256, 62, 0.4, -1, false, 'run')
    star(c, 332, 116, 22, gold)
  } else if (index === 14) {
    // Hortumu Bağla cover: blueprint fire-hose pipe puzzle + red hydrant + splashing water & flame
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#16467d')
    g.addColorStop(1, '#3176b5')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    // Glowing cyan pipe path connecting top-left hydrant to bottom-right fire
    line(c, [120, 96, 120, 210, 365, 210, 365, 290, 535, 290], ink, 56)
    line(c, [120, 96, 120, 210, 365, 210, 365, 290, 535, 290], '#28d6fa', 42)
    for (const [fx, fy] of [
      [120, 152],
      [242, 210],
      [365, 250],
      [452, 290],
    ]) {
      box(c, fx - 24, fy - 12, 48, 24, gold, 6, 4)
    }
    // Red hydrant top-left & cartoon flame bottom-right
    box(c, 84, 34, 72, 82, red, 18, 6)
    oval(c, 538, 254, 48, 62, '#ff3a1c', 6)
    oval(c, 538, 268, 28, 38, '#ffd93d', 4)
    runner(c, 2, 228, 264, 62, 0.25, 1, false, 'air')
    star(c, 480, 126, 22, '#7ef5ff')
  } else if (index === 15) {
    // Dondurma Kulesi cover: Maraş red-gold awning + giant stacked colorful ice-cream cone + Cat & Bunny!
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#1fa2ee')
    g.addColorStop(0.6, '#84e8ff')
    g.addColorStop(1, '#fff0c4')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    for (let i = 0; i < 10; i++) box(c, i * 70 - 10, -10, 70, 56, i % 2 ? red : gold, 14, 4)
    box(c, 0, 290, 665, 92, '#c7432a', 0, 6)
    poly(c, [278, 246, 388, 246, 333, 368], '#e6a34c', 6)
    for (const [sy, col] of [
      [226, '#ff5e84'],
      [172, '#6fe06a'],
      [118, '#ffdd38'],
    ] as const) {
      oval(c, 333, sy, 58, 42, col, 6)
    }
    runner(c, 0, 154, 258, 62, 0.25, 1, false, 'air')
    runner(c, 3, 514, 258, 62, 0.35, -1, false, 'run')
    star(c, 333, 62, 24, gold)
  } else if (index === 16) {
    // Halat Çekme cover: park fountain pool + golden tug rope + crimson knot + 2v2 Cat & Seagull vs Frog & Bunny!
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#1fa2ee')
    g.addColorStop(0.55, '#7de6ff')
    g.addColorStop(1, '#6dbd4a')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    box(c, 0, 232, 665, 150, '#6dbd4a', 0, 6)
    oval(c, 332, 304, 118, 56, '#28b8f0', 7, '#f5ebd6')
    line(c, [72, 224, 592, 224], ink, 26)
    line(c, [72, 224, 592, 224], '#e8a838', 15)
    oval(c, 332, 224, 22, 22, red, 5)
    runner(c, 0, 134, 242, 58, 0.2, -1, false, 'run')
    runner(c, 1, 218, 246, 52, 0.3, -1, false, 'run')
    runner(c, 2, 446, 246, 52, 0.1, 1, false, 'run')
    runner(c, 3, 534, 242, 58, 0.4, 1, false, 'run')
    star(c, 332, 116, 22, gold)
  } else if (index === 17) {
    // Trambolin Yıldızı cover: sunny sky + giant red-blue trampoline + leaping Cat & Frog reaching mega star!
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#1292e8')
    g.addColorStop(0.65, '#6ce2ff')
    g.addColorStop(1, '#6fc24c')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    oval(c, 332, 314, 236, 72, red, 7)
    oval(c, 332, 314, 188, 52, '#1d4b96', 5, gold)
    runner(c, 0, 210, 178, 62, 0.2, 1, false, 'air')
    runner(c, 2, 464, 198, 58, 0.35, -1, false, 'air')
    star(c, 332, 108, 42, '#58f2ff')
    star(c, 134, 102, 20, gold)
    oval(c, 548, 128, 30, 34, red, 6)
  } else if (index === 18) {
    // Kapı Mı, Tuzak Mı? cover: Bosphorus trapdoor bridge + glowing finish arch + Cat leaping past falling Seagull!
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#1494eb')
    g.addColorStop(0.55, '#5ce0ff')
    g.addColorStop(1, '#086fb8')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    box(c, 194, 42, 276, 48, red, 14, 6)
    for (let i = 0; i < 4; i++) {
      const col = i === 1 ? '#48d66b' : i === 2 ? '#ff4d3d' : '#c97e3e'
      box(c, 64 + i * 140, 218, 122, 82, col, 12, 6)
    }
    runner(c, 0, 264, 188, 62, 0.3, 1, false, 'air')
    runner(c, 1, 412, 294, 56, 0.4, -1, true, 'air')
    star(c, 332, 66, 18, gold)
  } else if (index === 19) {
    // Çaydanlık Bomba! cover: sunny tea garden + whistling steaming copper teapot + Cat chasing panicked Frog!
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#ff8e36')
    g.addColorStop(0.55, '#ffd470')
    g.addColorStop(1, '#d6bc8e')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    box(c, 0, 250, 665, 130, '#dec9a4', 0, 6)
    // Steaming red-hot copper kettle hovering center-top!
    oval(c, 332, 138, 62, 52, '#e65222', 6)
    box(c, 298, 72, 68, 32, '#ff7a2b', 10, 5)
    oval(c, 332, 60, 14, 14, gold, 4)
    runner(c, 0, 184, 260, 62, 0.3, 1, false, 'run')
    runner(c, 2, 484, 256, 62, 0.2, 1, true, 'air')
    star(c, 252, 86, 18, cream)
    star(c, 418, 92, 16, gold)
  } else if (index === 20) {
    // Sandal Yarışı cover: sparkling Golden Horn lanes + wooden Turkish sandals + Cat & Seagull rowing!
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#1294eb')
    g.addColorStop(0.55, '#5ce0ff')
    g.addColorStop(1, '#086fb8')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    line(c, [140, 100, 525, 100], red, 20)
    oval(c, 210, 272, 92, 38, '#ff4035', 6)
    oval(c, 464, 252, 86, 36, '#1f9be8', 6)
    line(c, [96, 268, 324, 268], '#e8b266', 14)
    line(c, [354, 248, 574, 248], '#e8b266', 14)
    runner(c, 0, 210, 246, 56, 0.2, 1, false, 'run')
    runner(c, 1, 464, 226, 52, 0.35, -1, false, 'run')
    star(c, 332, 98, 22, gold)
  } else if (index === 21) {
    // Karpuz Kes! cover: green-white Istanbul manav awning + sliced flying watermelon & golden pomegranate + katana slash!
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#2fa852')
    g.addColorStop(0.5, '#68d47a')
    g.addColorStop(1, '#265934')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    for (let i = 0; i < 10; i++) box(c, i * 70 - 10, -10, 70, 54, i % 2 ? '#2fa852' : cream, 14, 4)
    // Giant sliced watermelon + golden pomegranate
    oval(c, 232, 198, 78, 66, '#229942', 6)
    oval(c, 232, 206, 62, 46, '#ff4d58', 4)
    oval(c, 462, 168, 56, 56, gold, 6)
    line(c, [98, 312, 568, 86], gold, 22)
    line(c, [98, 312, 568, 86], cream, 9)
    runner(c, 3, 522, 276, 58, 0.25, -1, false, 'air')
    star(c, 344, 134, 24, gold)
  } else if (index === 22) {
    // Fırıldak Döner! cover: turquoise pool + colorful spinning carnival turntable + flying gold coins + Cat & Bunny!
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#1494eb')
    g.addColorStop(0.6, '#5edcff')
    g.addColorStop(1, '#086fb8')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    oval(c, 332, 266, 242, 92, '#ffcf24', 7)
    oval(c, 332, 266, 196, 68, '#ff4238', 5, cream)
    oval(c, 332, 266, 118, 40, '#28b8f0', 4, cream)
    oval(c, 332, 246, 24, 34, gold, 5)
    runner(c, 0, 204, 228, 60, 0.3, 1, false, 'run')
    runner(c, 3, 474, 234, 58, 0.2, -1, true, 'air')
    star(c, 332, 128, 24, gold)
    star(c, 152, 126, 18, gold)
  } else {
    // Kaptan Gaga Boss cover: turquoise Bosphorus waves + giant Seagull Captain hat + cat tossing golden simit
    const g = c.createLinearGradient(0, 0, 0, 376)
    g.addColorStop(0, '#0f95eb')
    g.addColorStop(0.6, '#58ddff')
    g.addColorStop(1, '#0973bd')
    c.fillStyle = g
    c.fillRect(0, 0, 665, 376)
    for (let i = 0; i < 14; i++) {
      poly(c, [430, 175, i * 60 - 30, 0, i * 60 + 16, 0], '#ffffff2a')
    }
    box(c, 0, 282, 665, 102, '#c98042', 0, 6)
    // Giant Seagull Captain Gaga looming on the right
    oval(c, 468, 212, 102, 108, cream, 7)
    oval(c, 468, 305, 115, 75, '#19386b', 7)
    poly(c, [332, 206, 428, 178, 424, 232], '#ffb512', 6)
    oval(c, 426, 178, 14, 20, ink)
    oval(c, 422, 172, 5, 6, cream)
    line(c, [404, 152, 446, 166], ink, 9)
    // Captain Hat
    box(c, 378, 66, 178, 48, cream, 16, 6)
    box(c, 386, 106, 162, 20, '#142a52', 6, 5)
    box(c, 354, 120, 148, 16, ink, 8)
    star(c, 468, 92, 16, gold)
    // Hero Cat tossing a golden simit ring!
    runner(c, 0, 154, 268, 66, 0.35, 1, false, 'run')
    oval(c, 286, 142, 44, 22, '', 16, '#d98a2b')
    oval(c, 286, 142, 44, 22, '', 4, ink)
    star(c, 294, 88, 20, gold)
  }
  // Subtle comic halftone sheen & crisp inner highlight frame matching the original hand-inked covers
  const gloss = c.createLinearGradient(0, 0, 0, 120)
  gloss.addColorStop(0, 'rgba(255,255,245,0.22)')
  gloss.addColorStop(1, 'rgba(255,255,245,0)')
  c.fillStyle = gloss
  c.fillRect(0, 0, 665, 120)
  c.strokeStyle = ink
  c.lineWidth = 10
  c.strokeRect(5, 5, 655, 366)
  c.restore()
}
