import {
  CanvasTexture,
  CircleGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  SRGBColorSpace,
  Vector3,
} from 'three'
import { W, H, clamp, colors, random } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete, leaderCrown } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const cream = '#fff7df',
  ink = '#162544',
  gold = '#ffdc29',
  red = '#f0392b'

function plazaFloor() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const c = canvas.getContext('2d')!,
    rng = random(821)
  c.fillStyle = '#e8d4ad'
  c.fillRect(0, 0, 512, 512)
  for (let row = 0; row < 14; row++) {
    for (let col = 0; col < 14; col++) {
      c.fillStyle = ['#f5e4be', '#edd6aa', '#e5cca0'][Math.floor(rng() * 3)]
      c.fillRect(col * 37 + 2, row * 37 + 2, 33, 33)
    }
  }
  c.strokeStyle = '#c49d68'
  c.lineWidth = 8
  c.beginPath()
  c.arc(256, 256, 175, 0, Math.PI * 2)
  c.stroke()
  c.beginPath()
  c.arc(256, 256, 72, 0, Math.PI * 2)
  c.stroke()
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  return tex
}

function galataSquare() {
  const m = new Model()
  // Iconic Galata Tower framed so its stone balcony & pointed turret roof are 100% visible!
  m.drum('#f0be86', 0, 38, -264, 28, 32, 92, 20)
  m.drum('#c27d55', 0, 82, -264, 36, 30, 10, 20)
  m.drum(cream, 0, 89, -264, 36, 36, 6, 20)
  m.drum('#ffe09e', 0, 104, -264, 30, 30, 22, 20)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12
    m.box(ink, Math.sin(a) * 30.5, 104, -264 + Math.cos(a) * 30.5, 5, 11, 2, a)
  }
  m.drum('#22749c', 0, 142, -264, 2, 36, 52, 20)
  m.drum(gold, 0, 170, -264, 1.5, 2.8, 12, 10)

  // Colorful Galata cafés flanking the tower
  for (const [x, h, col] of [
    [-148, 86, '#ff986e'],
    [-86, 72, '#7ce0d4'],
    [86, 76, '#ffd06b'],
    [148, 90, '#ff7d6b'],
  ] as const) {
    m.box(col, x, h / 2, -242, 56, h, 48)
    m.box('#dc452a', x, h + 4, -242, 62, 10, 54)
    for (let j = 0; j < 5; j++) m.box(j % 2 ? cream : red, x - 20 + j * 10, 24, -214, 10, 4, 14)
    for (const dx of [-13, 13]) m.box(ink, x + dx, h - 22, -217, 12, 16, 2)
  }
  return m.mesh()
}

function pigeonModel() {
  const m = new Model()
  m.oval('#9fb3c8', 0, 10, 0, 9, 8, 12)
  m.oval('#dce8f5', 0, 16, 7, 6, 6, 6)
  m.oval('#ffaa18', 0, 15, 13, 2.5, 2, 4)
  m.oval('#59738c', -8, 11, -1, 3, 5, 8)
  m.oval('#59738c', 8, 11, -1, 3, 5, 8)
  return m.mesh(0.65)
}

function vintageCameraModel() {
  const g = new Group()
  const m = new Model()
  // Retro navy & cream rangefinder camera body
  m.box('#1e3a68', 0, 0, 0, 44, 28, 22)
  m.box(cream, 0, 15, 0, 44, 7, 22)
  // Red shutter button & gold wind knob
  m.drum(red, -14, 20, 0, 4.5, 4.5, 4, 12)
  m.drum(gold, 14, 20, 0, 5.5, 5.5, 4, 12)
  // Protruding gold & dark glass camera lens facing +Z
  m.drum(gold, 0, -1, 14, 12, 13, 10, 18, Math.PI / 2)
  m.drum(ink, 0, -1, 19, 9.5, 9.5, 4, 18, Math.PI / 2)
  m.oval('#4ee2ff', 2, 1, 21.5, 3.2, 3.2, 1.5)
  // Silver pop-up flash dish on top-right
  m.drum('#d9e6f2', 11, 28, 2, 8, 4, 10, 14, Math.PI / 2)
  g.add(m.mesh(0.8))
  // Glowing flash bulb that flares when snapping the photo!
  const bulbMat = new MeshBasicMaterial({ color: '#fff8c8' })
  const bulb = new Mesh(new CircleGeometry(7.2, 16), bulbMat)
  bulb.position.set(11, 28, 7.5)
  g.add(bulb)
  return { group: g, bulb, bulbMat }
}

export type PhotoPlayer = {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  dash: number
  stun: number
}

export type PhotoView = {
  time: number
  players: PhotoPlayer[]
  frameX: number
  frameY: number
  frameR: number
  pigeonX: number
  pigeonY: number
  hasPigeon: boolean
  posing: boolean
  leader: number
  me: number
}

const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 435, 425)
camera.lookAt(0, 10, -28)
camera.updateMatrixWorld()

const proj = new Vector3()
export function projectPhoto(x: number, y: number, h = 20) {
  const p = proj.set(x - 195, h, y - 345).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function createPhotoBooth() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1fa2ee'],
    [0.52, '#73e2ff'],
    [1, '#fff0cc'],
  ])

  const floor = new Mesh(
    new PlaneGeometry(460, 460),
    new MeshLambertMaterial({ map: plazaFloor() }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, 0, -10)
  scene.add(floor, galataSquare())

  // 3D Golden Camera Viewfinder Frame + 4 floating L-shaped corner brackets!
  const frameGroup = new Group()
  const outerRing = new Mesh(
    new RingGeometry(0.92, 1.0, 48),
    new MeshBasicMaterial({ color: gold }),
  )
  outerRing.rotation.x = -Math.PI / 2
  const innerFill = new Mesh(
    new CircleGeometry(1.0, 48),
    new MeshBasicMaterial({ color: '#fff399', transparent: true, opacity: 0.24, depthWrite: false }),
  )
  innerFill.rotation.x = -Math.PI / 2
  const bullseye = new Mesh(
    new CircleGeometry(0.38, 36),
    new MeshBasicMaterial({ color: '#ffdc29', transparent: true, opacity: 0.56, depthWrite: false }),
  )
  bullseye.rotation.x = -Math.PI / 2
  bullseye.position.y = 0.4
  const bm = new Model()
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      bm.box(gold, sx * 0.85, 0.08, sz * 0.96, 0.34, 0.08, 0.09)
      bm.box(gold, sx * 0.96, 0.08, sz * 0.85, 0.09, 0.08, 0.34)
    }
  }
  frameGroup.add(innerFill, bullseye, outerRing, bm.mesh())
  frameGroup.position.y = 1.6
  scene.add(frameGroup)

  // Photobombing Istanbul pigeons cluster!
  const pigeonGroup = new Group()
  const pRing = new Mesh(
    new RingGeometry(34, 40, 32),
    new MeshBasicMaterial({ color: red, transparent: true, opacity: 0.72 }),
  )
  pRing.rotation.x = -Math.PI / 2
  pRing.position.y = 1.8
  pigeonGroup.add(pRing)
  const birds = [-14, 0, 14].map((dx, i) => {
    const b = pigeonModel()
    b.position.set(dx, 0, i === 1 ? -12 : 10)
    b.rotation.y = i * 2.1
    pigeonGroup.add(b)
    return b
  })
  pigeonGroup.visible = false
  scene.add(pigeonGroup)

  // Floating 3D vintage camera hovering cleanly above the right-side Galata café!
  const camProp = vintageCameraModel()
  camProp.group.position.set(122, 92, -150)
  camProp.group.scale.setScalar(0.86)
  scene.add(camProp.group)

  const shadowMat = shadow()
  const cast = colors.map((col, id) => {
    const actor = athlete(id, -0.35)
    actor.body.scale.setScalar(0.9)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const shade = new Mesh(new PlaneGeometry(52, 44), shadowMat)
    shade.rotation.x = -Math.PI / 2
    const ring = new Mesh(new RingGeometry(19, 24, 28), new MeshBasicMaterial({ color: col }))
    ring.rotation.x = -Math.PI / 2
    scene.add(actor.body, shade, ring)
    return { ...actor, shade, ring, crown }
  })

  return (c: C, v: PhotoView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    frameGroup.position.set(v.frameX - 195, 1.6, v.frameY - 345)
    frameGroup.scale.setScalar(v.frameR)

    // Floating vintage camera bobs and tracks the golden photo viewfinder!
    camProp.group.position.set(122 + Math.sin(t * 1.9) * 6, 92 + Math.cos(t * 2.6) * 5, -150)
    camProp.group.lookAt(v.frameX - 195, 14, v.frameY - 345)
    camProp.bulb.scale.setScalar(v.posing ? 2.4 : 1)
    camProp.bulbMat.color.set(v.posing ? '#ffffff' : '#ffe888')

    pigeonGroup.visible = v.hasPigeon
    if (v.hasPigeon) {
      pigeonGroup.position.set(v.pigeonX - 195, 0, v.pigeonY - 345)
      birds.forEach((b, i) => {
        b.position.y = Math.abs(Math.sin(t * 7 + i * 1.7)) * 8
        b.rotation.y = t * 1.6 + i * 2.1
      })
    }

    for (const p of v.players) {
      const a = cast[p.id]
      const x = p.x - 195,
        z = p.y - 345
      const spd = clamp(Math.hypot(p.vx, p.vy) / 110, 0, 1)
      const hop = v.posing ? Math.abs(Math.sin(t * 10 + p.id)) * 18 : 0
      a.body.position.set(x, hop, z)
      a.pose(t, v.posing ? 0.3 : spd, v.posing ? 0 : clamp(p.vx / 120, -1, 1), 0, clamp(p.dash / 0.18, 0, 1), clamp(p.stun / 0.35, 0, 1), v.posing ? 0.9 : 0)
      a.crown.visible = p.id === v.leader
      if (a.crown.visible) a.crown.rotation.y = t * 2.6
      a.shade.position.set(x + 3, 0.8, z - 3)
      a.ring.position.set(x, 1.2, z)
      a.ring.material.color.set(p.id === v.me ? gold : colors[p.id])
    }

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createPhotoBooth> | undefined
export function drawPhotoBooth(c: C, v: PhotoView) {
  draw ??= createPhotoBooth()
  draw(c, v)
}
