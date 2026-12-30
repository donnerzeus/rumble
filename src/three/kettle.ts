import {
  CanvasTexture,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  SRGBColorSpace,
  SphereGeometry,
  Vector3,
} from 'three'
import { W, H, clamp, colors, random } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete, leaderCrown } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const cream = '#fff7df',
  ink = '#152442',
  gold = '#ffdc29',
  red = '#ee3228'

function courtyardFloor() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const c = canvas.getContext('2d')!,
    rng = random(913)
  c.fillStyle = '#dec9a4'
  c.fillRect(0, 0, 512, 512)
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 12; col++) {
      c.fillStyle = ['#ebd7b2', '#e0c99e', '#d6bc8e'][Math.floor(rng() * 3)]
      c.fillRect(col * 43 + 2, row * 43 + 2, 39, 39)
    }
  }
  c.strokeStyle = '#9c5a2b'
  c.lineWidth = 10
  c.strokeRect(20, 20, 472, 472)
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  return tex
}

function teaGardenWalls() {
  const m = new Model()
  // Cozy Istanbul kahvehane stone walls + wooden tea tables around the square!
  m.box('#9e572c', 0, 14, -184, 384, 28, 16)
  m.box('#9e572c', -184, 14, 0, 16, 28, 384)
  m.box('#9e572c', 184, 14, 0, 16, 28, 384)
  m.box(cream, 0, 29, -184, 390, 4, 20)
  // Decorative awnings & fairy lights in the back
  for (let i = -4; i <= 4; i++) {
    m.box(i % 2 ? '#1e8a52' : cream, i * 44, 62, -206, 44, 14, 36)
  }
  // Plane tree trunks in back corners
  for (const s of [-1, 1]) {
    m.drum('#734222', s * 158, 38, -166, 12, 15, 76, 10)
    m.oval('#3ca84a', s * 158, 92, -166, 42, 34, 42)
  }
  return m.mesh()
}

function copperKettleModel() {
  const g = new Group()
  const m = new Model()
  // Glowing red-hot Turkish copper çaydanlık (teapot bomb!)
  m.oval('#e65222', 0, 12, 0, 18, 15, 18)
  m.drum('#ff7a2b', 0, 27, 0, 11, 14, 10, 16)
  m.oval(gold, 0, 34, 0, 4.5, 4.5, 4.5)
  // Spout & curved handle
  m.stroke('#ff9436', 3.4, [14, 12, 0], [24, 18, 0], [28, 28, 0])
  m.stroke(ink, 3.2, [-14, 24, 0], [-24, 18, 0], [-16, 8, 0])
  g.add(m.mesh(0.8))
  return g
}

export type KettlePlayer = { id: number; x: number; y: number; vx: number; vy: number; dash: number; stun: number }
export type KettleView = {
  time: number
  players: KettlePlayer[]
  holder: number
  fuseRatio: number // 0 (cool) -> 1 (about to explode!)
  leader: number
  me: number
}

const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 445, 415)
camera.lookAt(0, 8, -16)
camera.updateMatrixWorld()

const proj = new Vector3()
export function projectKettle(x: number, y: number, h = 24) {
  const p = proj.set(x - 195, h, y - 345).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function createKettle() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1aa0ee'],
    [0.54, '#73e2ff'],
    [1, '#fff0cc'],
  ])

  const floor = new Mesh(new PlaneGeometry(372, 372), new MeshLambertMaterial({ map: courtyardFloor() }))
  floor.rotation.x = -Math.PI / 2
  scene.add(floor, teaGardenWalls())

  const kettle = copperKettleModel()
  scene.add(kettle)

  // Danger aura ring pulsing crimson underneath whoever holds the hot teapot!
  const dangerMat = new MeshBasicMaterial({ color: red, transparent: true, opacity: 0.72 })
  const dangerRing = new Mesh(new RingGeometry(28, 38, 32), dangerMat)
  dangerRing.rotation.x = -Math.PI / 2
  dangerRing.position.y = 2.2
  scene.add(dangerRing)

  // Rising whistle steam puffs above the boiling teapot
  const steamMat = new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.78 })
  const steams = Array.from({ length: 4 }, () => {
    const s = new Mesh(new SphereGeometry(6, 8, 6), steamMat)
    scene.add(s)
    return s
  })

  const shadowMat = shadow()
  const cast = colors.map((col, id) => {
    const actor = athlete(id, -0.35)
    actor.body.scale.setScalar(0.88)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const shade = new Mesh(new PlaneGeometry(50, 42), shadowMat)
    shade.rotation.x = -Math.PI / 2
    const ring = new Mesh(new RingGeometry(18, 23, 28), new MeshBasicMaterial({ color: col }))
    ring.rotation.x = -Math.PI / 2
    scene.add(actor.body, shade, ring)
    return { ...actor, crown, shade, ring }
  })

  return (c: C, v: KettleView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    for (const p of v.players) {
      const a = cast[p.id]
      const x = p.x - 195,
        z = p.y - 345
      const spd = clamp(Math.hypot(p.vx, p.vy) / 110, 0, 1)
      a.body.position.set(x, 0, z)
      a.pose(t, spd, clamp(p.vx / 120, -1, 1), 0, clamp(p.dash / 0.18, 0, 1), clamp(p.stun / 0.7, 0, 1), 0)
      a.crown.visible = p.id === v.leader && p.id !== v.holder
      if (a.crown.visible) a.crown.rotation.y = t * 2.5
      a.shade.position.set(x + 2, 0.8, z - 2)
      a.ring.position.set(x, 1.2, z)
      a.ring.material.color.set(p.id === v.me ? gold : colors[p.id])
    }

    // Hover & rattle the boiling teapot above the current holder!
    const h = v.players[v.holder]
    const hx = h.x - 195,
      hz = h.y - 345
    const shake = v.fuseRatio * (still ? 0 : Math.sin(t * 36) * 5)
    kettle.position.set(hx + shake, 68 + Math.sin(t * 10) * 4, hz)
    kettle.rotation.set(0, t * 2.4, Math.sin(t * 28) * 0.16 * v.fuseRatio)
    kettle.scale.setScalar(1 + v.fuseRatio * 0.34 + Math.sin(t * 24) * 0.08 * v.fuseRatio)

    dangerRing.position.set(hx, 2.2, hz)
    dangerRing.scale.setScalar(0.9 + Math.sin(t * (10 + v.fuseRatio * 18)) * 0.16)

    steams.forEach((s, i) => {
      const ph = (t * (1.2 + v.fuseRatio * 1.4) + i / steams.length) % 1
      s.visible = !still
      s.position.set(hx + Math.sin(t * 5 + i) * 10, 98 + ph * 48, hz)
      s.scale.setScalar(Math.max(0.05, Math.sin(ph * Math.PI) * (0.6 + v.fuseRatio * 0.7)))
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createKettle> | undefined
export function drawKettle(c: C, v: KettleView) {
  draw ??= createKettle()
  draw(c, v)
}
