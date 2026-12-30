import {
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  SphereGeometry,
  TorusGeometry,
} from 'three'
import { W, H, clamp } from '../engine.ts'
import type { C } from '../art.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, skyTexture } from './stage.ts'

const cream = '#fff7df',
  ink = '#152442',
  gold = '#ffdc29',
  red = '#ee3228',
  pipeDry = '#7d92a8',
  pipeWet = '#28d2f5'

const focal = 1050

function pipeTileModel(kind: 'I' | 'L', wet: boolean) {
  const m = new Model()
  const col = wet ? pipeWet : pipeDry
  const ring = wet ? '#fff3a0' : '#d6a43e'
  // Clean 3D brass-flanged fire hose pipe segment centered on tile (spacing 76px)
  if (kind === 'I') {
    // Connects North (+Y) & South (-Y) at rot=0
    m.drum(col, 0, 0, 0, 12, 12, 74, 16)
    for (const dy of [-32, 32]) m.drum(ring, 0, dy, 0, 15.5, 15.5, 7, 16)
  } else {
    // Connects North (+Y) & East (+X) at rot=0
    m.drum(col, 0, 18, 0, 12, 12, 38, 16)
    m.drum(col, 18, 0, 0, 12, 12, 38, 16, Math.PI / 2)
    m.oval(col, 0, 0, 0, 13.5, 13.5, 13.5)
    m.drum(ring, 0, 32, 0, 15.5, 15.5, 7, 16)
    m.drum(ring, 32, 0, 0, 15.5, 15.5, 7, 16, Math.PI / 2)
  }
  return m.mesh(0.85)
}

function hydrantModel() {
  const m = new Model()
  m.drum(red, 0, 0, 0, 15, 17, 36, 16)
  m.oval(red, 0, 18, 0, 15, 10, 15)
  m.drum(gold, 0, 27, 0, 6, 8, 6, 12)
  for (const s of [-1, 1]) m.drum(gold, s * 16, 4, 0, 6, 6, 9, 10, Math.PI / 2)
  return m.mesh(0.85)
}

function fireFlameModel() {
  const m = new Model()
  // Crisp sculpted 3-tongue 3D cartoon campfire flame (pointed tips pointing UP!)
  m.drum('#ff3814', 0, 8, 0, 2, 22, 46, 14)
  m.drum('#ff5c14', -13, 2, 2, 1.5, 13, 30, 12)
  m.drum('#ff5c14', 13, 2, 2, 1.5, 13, 30, 12)
  m.oval('#ff3814', 0, -14, 0, 21, 13, 14)
  m.drum('#ffaa14', 0, 1, 7, 1.5, 14, 30, 12)
  m.oval('#ffea4d', 0, -10, 12, 9, 10, 6)
  return m.mesh(0.75)
}

export type PipeCell = { kind: 'I' | 'L'; rot: number; wet: boolean }
export type PipesView = {
  time: number
  cells: PipeCell[]
  extinguished: number
}

function createPipes() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#184478'],
    [0.5, '#2b6da8'],
    [1, '#589ad1'],
  ])

  const camera = new PerspectiveCamera((Math.atan(H / 2 / focal) * 360) / Math.PI, W / H, 20, 2200)
  camera.position.set(0, 0, focal)
  camera.lookAt(0, 0, 0)

  // Cobblestone tile board backing centered at screen (195, 344) -> world (0, -6)
  const board = new Model()
  board.box(ink, 0, -6, -24, 332, 332, 16)
  board.box('#2a3f63', 0, -6, -18, 322, 322, 10)
  for (let i = 0; i < 16; i++) {
    const cx = ((i % 4) - 1.5) * 76
    const cy = -6 - (Math.floor(i / 4) - 1.5) * 76
    board.box((i + Math.floor(i / 4)) % 2 ? '#34507d' : '#3d5c8f', cx, cy, -12, 70, 70, 6)
  }
  scene.add(board.mesh())

  // Red Fire Hydrant inlet above top-left tile (0,0)
  const hydrant = hydrantModel()
  hydrant.position.set(-1.5 * 76, -6 + 1.5 * 76 + 58, 4)
  scene.add(hydrant)

  // Blazing fire outlet below bottom-right tile (3,3) + celebratory water splash ring
  const flame = fireFlameModel()
  flame.position.set(1.5 * 76, -6 - 1.5 * 76 - 52, 8)
  scene.add(flame)

  const splash = new Mesh(
    new TorusGeometry(24, 5, 10, 24),
    new MeshBasicMaterial({ color: '#8ef5ff', transparent: true, opacity: 0.85 }),
  )
  splash.position.copy(flame.position)
  splash.visible = false
  scene.add(splash)

  // Water droplets bursting when fire is extinguished
  const dropMat = new MeshPhongMaterial({ color: '#58ecff', shininess: 90 })
  const drops = Array.from({ length: 6 }, () => {
    const d = new Mesh(new SphereGeometry(5, 8, 6), dropMat)
    d.visible = false
    scene.add(d)
    return d
  })

  // 16 3D Pipe tiles with smooth rotational interpolation!
  const tiles = Array.from({ length: 16 }, (_, i) => {
    const group = new Group()
    const cx = ((i % 4) - 1.5) * 76
    const cy = -6 - (Math.floor(i / 4) - 1.5) * 76
    group.position.set(cx, cy, 4)
    const variants = {
      I0: pipeTileModel('I', false),
      I1: pipeTileModel('I', true),
      L0: pipeTileModel('L', false),
      L1: pipeTileModel('L', true),
    }
    Object.values(variants).forEach((v) => {
      v.visible = false
      group.add(v)
    })
    scene.add(group)
    return { group, variants, curRot: 0 }
  })

  // Subtle decorative brick skyline framing top & bottom
  const frame = new Model()
  frame.box('#c75234', 0, 240, -60, 440, 120, 20)
  frame.box(cream, 0, 182, -55, 440, 8, 22)
  scene.add(frame.mesh())

  return (c: C, v: PipesView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    for (let i = 0; i < 16; i++) {
      const cell = v.cells[i]
      const tile = tiles[i]
      const targetAngle = -cell.rot * (Math.PI / 2)
      let diff = targetAngle - tile.curRot
      while (diff > Math.PI) diff -= Math.PI * 2
      while (diff < -Math.PI) diff += Math.PI * 2
      tile.curRot = still ? targetAngle : tile.curRot + diff * 0.32
      tile.group.rotation.z = tile.curRot
      tile.variants.I0.visible = cell.kind === 'I' && !cell.wet
      tile.variants.I1.visible = cell.kind === 'I' && cell.wet
      tile.variants.L0.visible = cell.kind === 'L' && !cell.wet
      tile.variants.L1.visible = cell.kind === 'L' && cell.wet
    }

    // Flicker flame or blast water spray when solved!
    const out = v.extinguished > 0
    flame.visible = !out
    if (flame.visible) {
      flame.scale.set(1 + Math.sin(t * 14) * 0.1, 1 + Math.cos(t * 16) * 0.14, 1)
    }
    splash.visible = out
    if (out) {
      const ph = 1 - clamp(v.extinguished, 0, 1)
      splash.scale.setScalar(0.5 + ph * 1.4)
      drops.forEach((d, di) => {
        d.visible = true
        const ang = (di * Math.PI * 2) / 6 + t * 4
        d.position.set(flame.position.x + Math.cos(ang) * (12 + ph * 44), flame.position.y + Math.sin(ang) * (12 + ph * 44), 16)
      })
    } else {
      for (const d of drops) d.visible = false
    }

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createPipes> | undefined
export function drawPipes(c: C, v: PipesView) {
  draw ??= createPipes()
  draw(c, v)
}
