import {
  CanvasTexture,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  SRGBColorSpace,
  Vector3,
} from 'three'
import { W, H, clamp, colors } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete, leaderCrown } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const cream = '#fff7df',
  gold = '#ffdc29',
  brick = '#c45435'

export const GRID = 16
export type ChalkPlayer = { id: number; x: number; y: number; vx: number; vy: number; stun: number }

export type CourtyardView = {
  time: number
  owner: Int8Array
  trail: Int8Array
  players: ChalkPlayer[]
  leader: number
}

const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 495, 420)
camera.lookAt(0, -10, -8)
camera.updateMatrixWorld()

const proj = new Vector3()
export function projectCourtyard(x: number, y: number, h = 20) {
  const p = proj.set(x - 195, h, y - 340).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

const fillColors = ['#ff5247', '#35a2ff', '#7ce034', '#ff80be']
const trailColors = ['#ff9e96', '#8fd3ff', '#baf285', '#ffc2e0']

function createCourtyard() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1ea2ee'],
    [0.52, '#73e2ff'],
    [1, '#fff0cc'],
  ])

  // Dynamic 512x512 stone courtyard chalk canvas texture updated cleanly each frame!
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d')!
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace

  const floor = new Mesh(new PlaneGeometry(288, 288), new MeshLambertMaterial({ map: tex }))
  floor.rotation.x = -Math.PI / 2
  floor.position.y = 0
  scene.add(floor)

  // Warm brick school courtyard border walls, basketball hoop & chalk boxes!
  const wall = new Model()
  wall.box('#78be4b', 0, -2, 0, 1200, 2, 1200)
  for (const s of [-1, 1]) {
    wall.box(brick, s * 162, 14, 0, 24, 30, 344)
    wall.box(cream, s * 162, 30, 0, 28, 4, 348)
    wall.box(brick, 0, 14, s * 162, 344, 30, 24)
    wall.box(cream, 0, 30, s * 162, 348, 4, 28)
  }
  // Schoolyard mini basketball backboard at the north wall!
  wall.drum('#5b6f8a', 0, 56, -162, 5, 6, 72, 10)
  wall.box(cream, 0, 92, -156, 66, 42, 6)
  wall.box('#ee382b', 0, 88, -152.5, 28, 22, 1)
  wall.hoop('#ff6b24', 0, 77, -142, 12, 2.2)
  // Oversized pastel chalk sticks resting along the walls
  for (const [cx, cz, col] of [
    [-162, -90, '#ff5247'],
    [162, -70, '#35a2ff'],
    [-162, 85, '#7ce034'],
    [162, 95, '#ff80be'],
  ] as const) {
    wall.drum(col, cx, 35, cz, 5, 5, 26, 10, Math.PI / 2)
  }
  scene.add(wall.mesh())

  const shadowMat = shadow()
  const cast = colors.map((col, id) => {
    const actor = athlete(id, -0.45)
    actor.body.scale.setScalar(0.82)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const shade = new Mesh(new PlaneGeometry(46, 38), shadowMat)
    shade.rotation.x = -Math.PI / 2
    const ring = new Mesh(new RingGeometry(17, 22, 28), new MeshBasicMaterial({ color: id ? col : gold }))
    ring.rotation.x = -Math.PI / 2
    scene.add(actor.body, shade, ring)
    return { ...actor, shade, ring, crown }
  })

  return (c: C, v: CourtyardView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    // Paint the 16x16 chalk territory & open trails onto the stone courtyard texture
    ctx.fillStyle = '#d9cfba'
    ctx.fillRect(0, 0, 512, 512)
    const cell = 512 / GRID
    for (let r = 0; r < GRID; r++) {
      for (let col = 0; col < GRID; col++) {
        const idx = r * GRID + col
        const x = col * cell,
          y = r * cell
        const own = v.owner[idx]
        const tr = v.trail[idx]
        if (own >= 0) {
          ctx.fillStyle = fillColors[own]
          ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2)
          ctx.fillStyle = 'rgba(255,255,255,0.18)'
          ctx.fillRect(x + 3, y + 3, cell - 6, 4)
        } else {
          ctx.fillStyle = (r + col) % 2 ? '#e4dbc6' : '#dcd2bc'
          ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2)
        }
        if (tr >= 0) {
          ctx.fillStyle = trailColors[tr]
          ctx.fillRect(x + 5, y + 5, cell - 10, cell - 10)
          ctx.strokeStyle = '#ffffff'
          ctx.lineWidth = 2
          ctx.strokeRect(x + 6, y + 6, cell - 12, cell - 12)
        }
      }
    }
    tex.needsUpdate = true

    for (const p of v.players) {
      const a = cast[p.id]
      const x = p.x - 195,
        z = p.y - 340
      const spd = clamp(Math.hypot(p.vx, p.vy) / 110, 0, 1)
      a.body.position.set(x, 1, z)
      a.pose(t, spd, clamp(p.vx / 110, -1, 1), 0, 0, clamp(p.stun, 0, 1), 0)
      a.crown.visible = p.id === v.leader
      if (a.crown.visible) a.crown.rotation.y = t * 2.5
      a.shade.position.set(x + 3, 1.2, z - 3)
      a.ring.position.set(x, 1.6, z)
    }

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createCourtyard> | undefined
export function drawCourtyard(c: C, v: CourtyardView) {
  draw ??= createCourtyard()
  draw(c, v)
}
