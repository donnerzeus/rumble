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
import { W, H, colors, random } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const gold = '#ffdc29'

function dirtRingTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const c = canvas.getContext('2d')!,
    rng = random(519)
  c.fillStyle = '#e5c088'
  c.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 600; i++) {
    c.fillStyle = i % 2 ? '#d4aa6e' : '#f2d4a2'
    c.fillRect(rng() * 512, rng() * 512, 5, 5)
  }
  c.translate(256, 256)
  // Outer chalk ring (+1)
  c.beginPath()
  c.arc(0, 0, 224, 0, Math.PI * 2)
  c.fillStyle = 'rgba(255,248,224,0.18)'
  c.fill()
  c.strokeStyle = '#fff9e6'
  c.lineWidth = 10
  c.stroke()
  // Inner turquoise ring (+2)
  c.beginPath()
  c.arc(0, 0, 128, 0, Math.PI * 2)
  c.fillStyle = 'rgba(42,190,235,0.22)'
  c.fill()
  c.strokeStyle = '#38d2ff'
  c.lineWidth = 8
  c.stroke()
  // Golden center bullseye (+4)
  c.beginPath()
  c.arc(0, 0, 56, 0, Math.PI * 2)
  c.fillStyle = 'rgba(255,220,41,0.52)'
  c.fill()
  c.strokeStyle = gold
  c.lineWidth = 8
  c.stroke()
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  return tex
}

function marbleModel(id: number) {
  const m = new Model()
  const core = colors[id]
  const swirl = ['#fff5b0', '#c7f4ff', '#e4ff9e', '#ffe0f2'][id]
  m.oval(core, 0, 0, 0, 16, 16, 16)
  m.hoop(swirl, 0, 0, 0, 15.6, 2.4)
  m.oval('#ffffff', -5, 7, 10, 4.5, 3, 2.5)
  return m.mesh(0.85)
}

export type MarbleBall = { id: number; x: number; y: number; vx: number; vy: number; out: boolean }
export type MarblesView = {
  time: number
  balls: MarbleBall[]
  aiming: boolean
  me: number
}

const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 520, 460)
camera.lookAt(0, -10, -8)
camera.updateMatrixWorld()

const proj = new Vector3()
export function projectMarble(x: number, y: number, h = 16) {
  const p = proj.set(x - 195, h, y - 340).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function createMarbles() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1fa5ee'],
    [0.52, '#73e2ff'],
    [1, '#fff0cc'],
  ])

  // Grassy park surround + dirt marble arena
  const grass = new Mesh(new PlaneGeometry(1400, 1400), new MeshLambertMaterial({ color: '#78be4b' }))
  grass.rotation.x = -Math.PI / 2
  grass.position.y = -2
  const ringFloor = new Mesh(new PlaneGeometry(330, 330), new MeshLambertMaterial({ map: dirtRingTexture() }))
  ringFloor.rotation.x = -Math.PI / 2
  ringFloor.position.y = 0
  scene.add(grass, ringFloor)

  // Park stones & wooden bench rim
  const rim = new Model()
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI * 2) / 20
    rim.oval(i % 2 ? '#c2b097' : '#d6c5ab', Math.cos(a) * 168, 6, Math.sin(a) * 168, 16, 8, 14)
  }
  rim.box('#9c562c', 0, 16, -210, 160, 10, 28)
  rim.box('#783e1c', 0, 30, -222, 160, 20, 6)
  scene.add(rim.mesh())

  // Cheering 3D mascots watching from the corners around the ring!
  const spectators = colors.map((_, id) => {
    const actor = athlete(id, -0.25)
    actor.body.scale.setScalar(0.74)
    const ang = Math.PI * 0.75 + id * (Math.PI / 2)
    actor.body.position.set(Math.cos(ang) * 172, 0, Math.sin(ang) * 172)
    actor.body.lookAt(0, 0, 0)
    scene.add(actor.body)
    return actor
  })

  const shadowMat = shadow()
  const balls = colors.map((col, id) => {
    const mesh = marbleModel(id)
    const sh = new Mesh(new PlaneGeometry(38, 32), shadowMat)
    sh.rotation.x = -Math.PI / 2
    sh.position.y = 0.8
    const ring = new Mesh(new RingGeometry(17, 21, 24), new MeshBasicMaterial({ color: col }))
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 1.2
    scene.add(mesh, sh, ring)
    return { mesh, sh, ring }
  })

  return (c: C, v: MarblesView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    spectators.forEach((s, i) => {
      s.pose(t, 0.2, Math.sin(t * 2 + i) * 0.15, 0, 0, 0, !v.aiming ? Math.abs(Math.sin(t * 7 + i)) * 0.45 : 0)
    })

    for (const b of v.balls) {
      const m = balls[b.id]
      const x = b.x - 195,
        z = b.y - 340
      m.mesh.visible = m.sh.visible = m.ring.visible = !b.out
      if (b.out) continue
      m.mesh.position.set(x, 16, z)
      m.mesh.rotation.x += b.vy * 0.0025
      m.mesh.rotation.z -= b.vx * 0.0025
      m.sh.position.set(x + 3, 0.8, z - 3)
      m.ring.position.set(x, 1.2, z)
      m.ring.material.color.set(b.id === v.me ? gold : colors[b.id])
    }

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createMarbles> | undefined
export function drawMarbles(c: C, v: MarblesView) {
  draw ??= createMarbles()
  draw(c, v)
}
