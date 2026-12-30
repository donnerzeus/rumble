import {
  ExtrudeGeometry,
  Group,
  PerspectiveCamera,
  Shape,
} from 'three'
import { W, H, clamp } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, skyTexture } from './stage.ts'

const cream = '#fff7df',
  gold = '#ffdc29',
  red = '#ee3228',
  wood = '#a85a2e',
  woodLight = '#d68245'

function starGeo() {
  const s = new Shape()
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5
    const r = i % 2 ? 9 : 19
    const x = Math.sin(a) * r,
      y = Math.cos(a) * r
    if (i === 0) s.moveTo(x, y)
    else s.lineTo(x, y)
  }
  s.closePath()
  const g = new ExtrudeGeometry(s, { depth: 8, bevelEnabled: true, bevelSize: 1.4, bevelThickness: 1.4, bevelSegments: 2 })
  g.translate(0, 0, -4)
  return g
}

function marketBackdrop() {
  const m = new Model()
  // Warm antique stall wood table
  m.box('#612f1d', 0, -68, 0, 480, 120, 220)
  m.box('#b56436', 0, -6, 0, 492, 12, 232)
  m.box('#e39c5d', 0, 1, 110, 492, 4, 14)

  // Colorful Turkish bazaar awning & hanging kilim rugs in background
  for (let i = -5; i <= 5; i++) {
    m.box(i % 2 ? '#e03b2f' : '#ffcf33', i * 44, 178, -120, 44, 34, 48)
    m.oval(i % 2 ? '#e03b2f' : '#ffcf33', i * 44, 160, -96, 22, 10, 10)
  }
  // Vintage carpet panels behind the stall
  for (const [x, col, inner] of [
    [-138, '#a62638', '#ffcf40'],
    [0, '#1e5b8c', '#f5a623'],
    [138, '#287a56', '#ff6448'],
  ] as const) {
    m.box(col, x, 72, -162, 116, 152, 8)
    m.box(inner, x, 72, -157, 84, 112, 4)
    m.box(cream, x, 72, -154, 48, 66, 3)
  }
  // Antique brass samovar & gramophone silhouettes on the back shelf
  m.drum('#e8a620', -154, 24, -76, 14, 12, 34, 14)
  m.drum('#ffcf38', -154, 44, -76, 7, 13, 12, 14)
  m.box('#7a3e20', 152, 12, -76, 30, 16, 26)
  m.drum('#f0b624', 152, 34, -76, 18, 5, 22, 14, -0.45)

  return m.mesh()
}

function mysteryCrate() {
  const root = new Group()
  // Base wooden crate with brass trim (clean non-coplanar geometry + crisp ink outline)
  const bm = new Model()
  bm.box(wood, 0, 26, 0, 70, 48, 68)
  bm.box(woodLight, 0, 26, 35.2, 54, 34, 2)
  for (const s of [-1, 1]) {
    bm.box(gold, s * 34.5, 26, 34.5, 6, 48, 5)
    bm.box(gold, s * 34.5, 26, -34.5, 6, 48, 5)
  }
  bm.box(gold, 0, 26, 37, 15, 15, 3)
  root.add(bm.mesh(0.8))

  // Hinged wooden lid pivoting around back edge
  const lid = new Group()
  lid.position.set(0, 51, -34)
  const lm = new Model()
  lm.box(woodLight, 0, 6, 34, 74, 11, 72)
  lm.box(gold, 0, 12.2, 34, 20, 3, 74)
  lid.add(lm.mesh(0.75))
  root.add(lid)

  // Reward 3D Golden Star inside
  const starM = new Model()
  starM.part(starGeo(), gold, 0, 0, 0)
  const star = starM.mesh(0.85)
  star.position.set(0, 32, 0)
  star.visible = false
  root.add(star)

  // Giant red spring-loaded boxing glove trap!
  const glove = new Group()
  const gm = new Model()
  // Coiled steel spring stem
  for (let i = 0; i < 4; i++) gm.hoop('#cdd8e3', 0, -28 + i * 9, 0, 9, 2.2)
  // Chunky cartoon red boxing glove
  gm.oval(red, 0, 12, 4, 22, 20, 24)
  gm.oval('#ff7866', -7, 19, 14, 7, 5, 5)
  gm.oval(red, 18, 6, 8, 9, 10, 10)
  gm.drum(cream, 0, -6, 0, 15, 15, 11, 16)
  glove.add(gm.mesh(0.95))
  glove.position.set(0, 30, 0)
  glove.visible = false
  root.add(glove)

  return { root, lid, star, glove, openAmt: 0 }
}

export type FleaView = {
  time: number
  states: ('closed' | 'star' | 'glove')[]
  pot: number
  tumble: number
  cheer: number
}

function createFleaMarket() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#2a8ee0'],
    [0.5, '#7ad8ff'],
    [1, '#ffe6b8'],
  ])

  const camera = new PerspectiveCamera(43, W / H, 10, 1800)
  camera.position.set(0, 210, 505)
  camera.lookAt(0, 10, -8)

  scene.add(marketBackdrop())

  // 3 Mystery Crates cleanly framed inside the viewport with generous side margins!
  const crates = [-82, 0, 82].map((x) => {
    const cr = mysteryCrate()
    cr.root.position.set(x, 2, 16)
    cr.root.scale.setScalar(0.8)
    scene.add(cr.root)
    return cr
  })

  // Player's 3D Cat reacting in front of the stall cleanly below the crates & above the score cards!
  const cat = athlete(0, -0.15)
  cat.body.position.set(0, -34, 126)
  cat.body.scale.setScalar(0.82)
  scene.add(cat.body)

  return (c: C, v: FleaView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    crates.forEach((cr, i) => {
      const st = v.states[i]
      const target = st === 'closed' ? 0 : 1
      cr.openAmt = still ? target : clamp(cr.openAmt + (target - cr.openAmt) * 0.25, 0, 1)

      // Closed crates gently wiggle with anticipation!
      const wiggle = st === 'closed' && !still ? Math.sin(t * 4.5 + i * 2.1) * 0.045 : 0
      cr.root.rotation.z = wiggle
      cr.root.position.y = 2 + (st === 'closed' && !still ? Math.abs(Math.sin(t * 3 + i)) * 2.5 : 0)

      // Lid swings back open
      cr.lid.rotation.x = -cr.openAmt * 2.05

      // Star reward rises and spins
      cr.star.visible = st === 'star' && cr.openAmt > 0.2
      if (cr.star.visible) {
        cr.star.position.y = 32 + cr.openAmt * 48 + Math.sin(t * 6 + i) * 4
        cr.star.rotation.y = t * 3.6 + i
        cr.star.scale.setScalar(0.6 + cr.openAmt * 0.55)
      }

      // Giant spring-loaded boxing glove rockets upward & forward!
      cr.glove.visible = st === 'glove' && cr.openAmt > 0.15
      if (cr.glove.visible) {
        const spring = Math.sin(Math.min(1, cr.openAmt * 1.2) * Math.PI * 0.65)
        cr.glove.position.set(0, 30 + spring * 64, spring * 42)
        cr.glove.rotation.x = spring * 0.55
        cr.glove.scale.setScalar(0.55 + spring * 0.62)
      }
    })

    // Cat jumps on reward or does a dramatic comedic backflip when punched!
    const flip = clamp(v.tumble, 0, 1)
    const hop = clamp(v.cheer, 0, 1)
    cat.body.position.set(
      0,
      -34 + Math.sin(flip * Math.PI) * 54 + Math.sin(hop * Math.PI) * 28,
      126 + Math.sin(flip * Math.PI) * 40,
    )
    cat.pose(t, hop > 0 ? 0.5 : 0.15, Math.sin(t * 2.4) * 0.15, 0, 0, flip, Math.max(hop, flip))
    if (flip > 0.02) cat.body.rotation.x = -flip * Math.PI * 2

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createFleaMarket> | undefined
export function drawFleaMarket(c: C, v: FleaView) {
  draw ??= createFleaMarket()
  draw(c, v)
}
