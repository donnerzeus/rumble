import {
  CanvasTexture,
  CircleGeometry,
  ConeGeometry,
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
import { W, H, clamp, random } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const gold = '#ffdc29',
  wood = '#9c542c'

function cobblestones() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const c = canvas.getContext('2d')!,
    rng = random(619)
  c.fillStyle = '#252f4c'
  c.fillRect(0, 0, 512, 512)
  for (let row = 0; row < 16; row++) {
    const y = row * 32
    for (let col = 0; col < 10; col++) {
      const x = col * 54 + (row % 2) * 26 - 16
      c.fillStyle = ['#35446b', '#3e4f7a', '#2e3c5e'][Math.floor(rng() * 3)]
      c.beginPath()
      c.roundRect(x, y + 2, 48, 27, 6)
      c.fill()
      c.fillStyle = '#5f76a833'
      c.fillRect(x + 4, y + 4, 40, 4)
    }
  }
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  return map
}

function alleyWalls() {
  const m = new Model()
  const rng = random(912)
  // Left & right historic Istanbul night facades lining the narrow cobblestone alley
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const z = -220 + i * 94
      const h = 110 + (i % 2) * 32
      const col = ['#3a4870', '#48406e', '#2f4b6e'][i % 3]
      m.box(col, side * 195, h / 2, z, 64, h, 88)
      m.box('#212a47', side * 195, h + 4, z, 70, 8, 92)
      for (let wy = 34; wy < h - 18; wy += 32) {
        const lit = rng() > 0.35
        m.box(lit ? '#ffe082' : '#1b2440', side * 162, wy, z - 16, 2, 16, 14)
        m.box(lit && rng() > 0.3 ? '#ffe082' : '#1b2440', side * 162, wy, z + 16, 2, 16, 14)
      }
    }
  }
  // Glowing Delivery Gate Arch at the north end of the alley (z = -188)
  for (const s of [-1, 1]) {
    m.drum('#1f9bd6', s * 116, 48, -196, 7, 8, 96, 12)
    m.oval(gold, s * 116, 100, -196, 11, 11, 11)
  }
  m.box('#1982b8', 0, 96, -196, 246, 16, 14)
  m.box(gold, 0, 105, -196, 250, 5, 16)
  // Watchtower balcony framed cleanly below the top HUD so the Fenerci Seagull is visible!
  m.box('#2b385c', 0, 34, -224, 134, 68, 42)
  m.box('#6b82b5', 0, 70, -214, 144, 7, 48)
  return m.mesh()
}

function parcelModel() {
  const m = new Model()
  m.box('#d68b42', 0, 0, 0, 26, 20, 22)
  m.box('#f2ba68', 0, 10.5, 0, 27, 2, 23)
  m.box('#ee382b', 0, 0, 0, 27.5, 4, 5)
  m.box('#ee382b', 0, 0, 0, 5, 21.5, 23.5)
  return m.mesh(0.85)
}

function coverCrate() {
  const m = new Model()
  m.box(wood, 0, 16, 0, 54, 32, 30)
  m.box('#c77a42', 0, 33.5, 0, 56, 3.5, 32)
  m.box('#783a1d', 0, 16, 16, 46, 5, 2)
  return m.mesh(0.75)
}

export type AlleyCourier = {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  stun: number
  carrying: boolean
  delivered: boolean
}

export type AlleyParcel = {
  x: number
  y: number
  carrier: number
  delivered: boolean
}

export type AlleyView = {
  time: number
  couriers: AlleyCourier[]
  parcels: AlleyParcel[]
  crates: { x: number; y: number }[]
  beamX: number
  beamY: number
  beamR: number
  alert: boolean
}

const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 480, 425)
camera.lookAt(0, 0, -28)
camera.updateMatrixWorld()

const projVec = new Vector3()
export function projectAlley(x: number, y: number, h = 18) {
  const p = projVec.set(x - 195, h, y - 340).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function createAlley() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#0a122e'],
    [0.55, '#1a2754'],
    [1, '#39487a'],
  ])

  const floor = new Mesh(
    new PlaneGeometry(360, 620),
    new MeshLambertMaterial({ map: cobblestones() }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, 0, 10)
  scene.add(floor, alleyWalls())

  // Delivery zone glowing strip at y = 148 -> z = -192
  const goalStrip = new Mesh(
    new PlaneGeometry(236, 32),
    new MeshBasicMaterial({ color: '#4ef28a', transparent: true, opacity: 0.34 }),
  )
  goalStrip.rotation.x = -Math.PI / 2
  goalStrip.position.set(0, 0.8, -182)
  scene.add(goalStrip)

  // Fenerci Guard (Seagull) clearly visible on the watch balcony holding a glowing brass lantern!
  const guard = athlete(1, -0.35)
  guard.body.position.set(0, 74, -210)
  guard.body.scale.setScalar(1.05)
  const lantern = new Model()
  lantern.drum('#d99728', 22, 26, 16, 6, 7, 10, 10)
  lantern.oval('#fff49e', 22, 26, 20, 6.5, 6.5, 6.5)
  guard.body.add(lantern.mesh(0.6))
  scene.add(guard.body)

  // 3D volumetric golden spotlight cone + bright floor circle + sharp rim
  const coneMat = new MeshBasicMaterial({
    color: '#ffe878',
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
  })
  const beamCone = new Mesh(new ConeGeometry(1, 1, 28, 1, true), coneMat)
  scene.add(beamCone)

  const spotMat = new MeshBasicMaterial({
    color: '#fff299',
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  })
  const spotDisc = new Mesh(new CircleGeometry(1, 36), spotMat)
  spotDisc.rotation.x = -Math.PI / 2
  spotDisc.position.y = 1.4
  const spotRingMat = new MeshBasicMaterial({ color: gold })
  const spotRing = new Mesh(new RingGeometry(0.94, 1.0, 36), spotRingMat)
  spotRing.rotation.x = -Math.PI / 2
  spotRing.position.y = 1.8
  scene.add(spotDisc, spotRing)

  // Pooled 4 tactical cover crates
  const crateMeshes = Array.from({ length: 4 }, () => {
    const cr = coverCrate()
    scene.add(cr)
    return cr
  })

  // 3 Couriers (ids 0, 2, 3) + shadows
  const shadowMat = shadow()
  const courierMap = new Map<
    number,
    { body: Group; pose: ReturnType<typeof athlete>['pose']; shade: Mesh; ring: Mesh }
  >()
  for (const id of [0, 2, 3]) {
    const actor = athlete(id, -0.45)
    actor.body.scale.setScalar(0.92)
    const shade = new Mesh(new PlaneGeometry(54, 44), shadowMat)
    shade.rotation.x = -Math.PI / 2
    shade.position.y = 0.6
    const ring = new Mesh(
      new RingGeometry(20, 25, 32),
      new MeshBasicMaterial({ color: id === 0 ? gold : '#6be8ff' }),
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 1.1
    scene.add(actor.body, shade, ring)
    courierMap.set(id, { ...actor, shade, ring })
  }

  // 2 3D Cargo Parcels
  const parcelMeshes = [0, 1].map(() => {
    const pm = parcelModel()
    scene.add(pm)
    return pm
  })

  const lampOrigin = new Vector3(18, 102, -192)
  const targetVec = new Vector3()
  const upAxis = new Vector3(0, -1, 0)

  return (c: C, v: AlleyView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    // Position cover crates
    crateMeshes.forEach((cr, i) => {
      const pos = v.crates[i]
      cr.visible = !!pos
      if (pos) cr.position.set(pos.x - 195, 0, pos.y - 340)
    })

    // Aim Fenerci & volumetric spotlight cone at (beamX, beamY)
    const bx = v.beamX - 195
    const bz = v.beamY - 340
    guard.pose(t, 0.2, clamp(bx / 150, -0.7, 0.7), 0, 0, 0, v.alert ? 0.5 : 0)
    spotDisc.position.set(bx, 1.4, bz)
    spotDisc.scale.setScalar(v.beamR)
    spotRing.position.set(bx, 1.8, bz)
    spotRing.scale.setScalar(v.beamR)
    spotMat.color.set(v.alert ? '#ff8e59' : '#fff299')
    spotRingMat.color.set(v.alert ? '#ff4639' : gold)

    targetVec.set(bx, 0, bz)
    const dir = targetVec.clone().sub(lampOrigin)
    const len = dir.length()
    beamCone.position.copy(lampOrigin).addScaledVector(dir, 0.5)
    beamCone.scale.set(v.beamR, len, v.beamR)
    beamCone.quaternion.setFromUnitVectors(upAxis, dir.normalize())
    coneMat.color.set(v.alert ? '#ff7d47' : '#ffe878')

    // Update couriers
    for (const p of v.couriers) {
      const actor = courierMap.get(p.id)
      if (!actor) continue
      const x = p.x - 195,
        z = p.y - 340
      const speed = clamp(Math.hypot(p.vx, p.vy) / 100, 0, 1)
      actor.body.position.set(x, 0, z)
      actor.pose(t, speed, clamp(p.vx / 110, -1, 1), 0, 0, clamp(p.stun, 0, 1), p.delivered ? Math.abs(Math.sin(t * 7)) * 0.7 : 0)
      actor.shade.position.set(x + 3, 0.6, z - 3)
      actor.ring.position.set(x, 1.1, z)
      actor.ring.visible = p.id === 0 || p.carrying
    }

    // Update the 2 cargo parcels (carried above head or bobbing on the cobblestones)
    parcelMeshes.forEach((pm, i) => {
      const par = v.parcels[i]
      pm.visible = !!par
      if (!par) return
      if (par.carrier >= 0) {
        const holder = v.couriers.find((q) => q.id === par.carrier)
        if (holder) {
          pm.position.set(holder.x - 195, 62 + Math.sin(t * 10 + i) * 2.5, holder.y - 340)
          pm.rotation.y = t * 1.5
        }
      } else {
        pm.position.set(par.x - 195, 13 + Math.abs(Math.sin(t * 4.5 + i)) * 5, par.y - 340)
        pm.rotation.y = t * 2.2 + i
      }
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createAlley> | undefined
export function drawAlley(c: C, v: AlleyView) {
  draw ??= createAlley()
  draw(c, v)
}
