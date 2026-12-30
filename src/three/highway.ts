import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Fog,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  SphereGeometry,
  Vector3,
} from 'three'
import { W, H, clamp, random } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const cream = '#fff8e7',
  ink = '#162544',
  gold = '#ffdc29',
  red = '#ff4035',
  orange = '#ff582e'

const slices = 56
const zNear = 180
const zFar = -860
const scaleZ = 1.72

// Ribbon half-widths from left to right: shoulder, curb, asphalt
const offsets = [-136, -114, -104, 104, 114, 136]
const strips = offsets.length - 1

function createRoadRibbon() {
  const quadCount = slices * strips
  const positions = new Float32Array(quadCount * 6 * 3)
  const colors = new Float32Array(quadCount * 6 * 3)
  const normals = new Float32Array(quadCount * 6 * 3)
  for (let i = 0; i < normals.length; i += 3) normals[i + 1] = 1

  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(positions, 3))
  geo.setAttribute('color', new BufferAttribute(colors, 3))
  geo.setAttribute('normal', new BufferAttribute(normals, 3))

  const mat = new MeshLambertMaterial({ vertexColors: true })
  const mesh = new Mesh(geo, mat)
  mesh.frustumCulled = false

  const cSand = new Color('#f6cd8d')
  const cAsphaltA = new Color('#516070')
  const cAsphaltB = new Color('#59697a')
  const cRed = new Color('#ee382c')
  const cWhite = new Color('#fff8e6')

  function update(baseD: number, roadX: (d: number) => number) {
    let pi = 0
    let ci = 0
    for (let s = 0; s < slices; s++) {
      const z0 = zNear + ((zFar - zNear) * s) / slices
      const z1 = zNear + ((zFar - zNear) * (s + 1)) / slices
      const d0 = baseD - z0 / scaleZ
      const d1 = baseD - z1 / scaleZ
      const cx0 = roadX(d0) - 195
      const cx1 = roadX(d1) - 195
      const stripe = Math.floor(d0 / 26) & 1

      for (let k = 0; k < strips; k++) {
        const x0L = cx0 + offsets[k]
        const x0R = cx0 + offsets[k + 1]
        const x1L = cx1 + offsets[k]
        const x1R = cx1 + offsets[k + 1]
        const y = k === 2 ? 0.4 : k === 1 || k === 3 ? 1.4 : 0.8

        // Two triangles per quad (CCW facing +Y)
        positions[pi++] = x0L
        positions[pi++] = y
        positions[pi++] = z0
        positions[pi++] = x0R
        positions[pi++] = y
        positions[pi++] = z0
        positions[pi++] = x1R
        positions[pi++] = y
        positions[pi++] = z1

        positions[pi++] = x0L
        positions[pi++] = y
        positions[pi++] = z0
        positions[pi++] = x1R
        positions[pi++] = y
        positions[pi++] = z1
        positions[pi++] = x1L
        positions[pi++] = y
        positions[pi++] = z1

        const col =
          k === 0 || k === 4
            ? cSand
            : k === 1 || k === 3
              ? stripe
                ? cRed
                : cWhite
              : stripe
                ? cAsphaltA
                : cAsphaltB

        for (let v = 0; v < 6; v++) {
          colors[ci++] = col.r
          colors[ci++] = col.g
          colors[ci++] = col.b
        }
      }
    }
    geo.attributes.position.needsUpdate = true
    geo.attributes.color.needsUpdate = true
  }

  return { mesh, update }
}

function createDolmus(team: number) {
  const root = new Group()
  const body = new Group()
  const primary = team ? '#3ec8ff' : '#ffc618'
  const shade = team ? '#1c96db' : '#e09a08'

  const m = new Model()
  // Lower bumper & chassis
  m.box(ink, 0, 8, 0, 56, 8, 94)
  m.box(shade, 0, 18, 0, 54, 16, 90)
  // Upper cabin body
  m.box(primary, 0, 31, 4, 52, 22, 82)
  // Hood nose slope
  m.box(primary, 0, 22, -42, 50, 14, 12)
  // Roof rim & open sunroof frame so driver peeks out
  m.box(primary, 0, 44, -22, 48, 5, 28)
  m.box(primary, 0, 44, 30, 48, 5, 26)
  for (const s of [-1, 1]) m.box(primary, s * 21, 44, 4, 7, 5, 28)
  // Roof sign (Istanbul dolmuş lightbox)
  m.box(team ? '#175482' : '#ffdf38', 0, 50, -24, 34, 9, 9)
  m.box(cream, 0, 50, -28.6, 28, 5, 1)
  m.box(ink, 0, 50, 44.5, 22, 6, 1) // rear plate
  m.box(cream, 0, 50, 45.2, 18, 4, 1)
  // Front windshield & rear window
  m.box('#163d66', 0, 34, -37.2, 44, 14, 2)
  m.box('#66c8f5', -9, 36, -38.4, 14, 9, 1)
  m.box('#163d66', 0, 34, 45.2, 42, 13, 2)
  // Side windows & checkered Istanbul dolmuş stripe
  for (const s of [-1, 1]) {
    m.box('#1a4673', s * 26.3, 34, 6, 1.5, 12, 62)
    m.box(primary, s * 29, 27, -26, 6, 7, 4) // side mirror
    for (let i = 0; i < 8; i++) {
      m.box(i % 2 ? ink : cream, s * 27.3, 21, -30 + i * 9, 1, 4.5, 4.5)
    }
    // Glowing headlights
    m.oval(cream, s * 17, 17, -48.2, 6.2, 5.2, 2)
    m.oval('#fff9aa', s * 17, 17, -49.2, 4.2, 3.4, 1.5)
  }
  body.add(m.mesh(0.7))

  // Reactive red brake lights
  const brakeMat = new MeshPhongMaterial({
    color: '#c9231a',
    emissive: '#ff261b',
    emissiveIntensity: 0.25,
    shininess: 60,
  })
  const brakeLights = new Group()
  for (const s of [-1, 1]) {
    const lamp = new Mesh(new PlaneGeometry(12, 6.5), brakeMat)
    lamp.position.set(s * 17, 18, 45.8)
    brakeLights.add(lamp)
  }
  body.add(brakeLights)

  // 4 spinning wheels
  const wheels: Group[] = []
  for (const sx of [-1, 1]) {
    for (const sz of [-27, 27]) {
      const wheel = new Group()
      wheel.position.set(sx * 27, 10, sz)
      const wm = new Model()
      wm.drum(ink, 0, 0, 0, 10.5, 10.5, 8, 14, Math.PI / 2)
      wm.drum(cream, sx * 3.5, 0, 0, 5.5, 5.5, 2, 10, Math.PI / 2)
      wm.box(ink, sx * 4.5, 0, 0, 1, 9, 2)
      wheel.add(wm.mesh(0.75))
      root.add(wheel)
      wheels.push(wheel)
    }
  }

  // Both team racers ride in the dolmuş: active driver up front, co-pilot cheering behind!
  const drivers = (team ? [2, 3] : [0, 1]).map((id) => {
    const actor = athlete(id, -0.18)
    actor.body.scale.setScalar(0.54)
    body.add(actor.body)
    return { id, ...actor }
  })

  // Exhaust puff spheres & glowing golden turbo boost flames trailing behind each dolmuş
  const puffMat = new MeshBasicMaterial({ color: '#eef7ff', transparent: true, opacity: 0.55 })
  const puffs = [0, 1, 2].map(() => {
    const p = new Mesh(new SphereGeometry(5.5, 8, 6), puffMat)
    root.add(p)
    return p
  })
  const flameMat = new MeshBasicMaterial({ color: '#ffae14', transparent: true, opacity: 0.9 })
  const flame = new Mesh(new SphereGeometry(10, 8, 6), flameMat)
  flame.scale.set(1.1, 0.7, 2.2)
  flame.position.set(0, 12, 56)
  flame.visible = false
  root.add(flame)

  root.add(body)
  return { root, body, wheels, brakeMat, drivers, puffs, flame }
}

function createBarrier() {
  const g = new Group()
  const m = new Model()
  // Orange barricade board with cream stripes
  m.box(ink, 0, 14, 0, 100, 24, 12)
  m.box(orange, 0, 14, 0, 96, 20, 14)
  for (let i = -3; i <= 3; i += 2) {
    m.box(cream, i * 13, 14, 0.5, 9, 20, 14.6)
  }
  // Feet & blinking top beacon
  for (const s of [-1, 1]) {
    m.box('#35455c', s * 36, 3, 0, 10, 6, 22)
    m.oval(gold, s * 38, 27, 0, 5, 5, 5)
  }
  g.add(m.mesh())
  return g
}

function createShortcutPad() {
  const m = new Model()
  for (const dz of [-12, 6]) {
    m.box(gold, -8, 1.5, dz, 18, 1.6, 6, 0.58)
    m.box(gold, 8, 1.5, dz, 18, 1.6, 6, -0.58)
  }
  return m.mesh()
}

function createSpeedBump() {
  const g = new Group()
  const m = new Model()
  // Raised striped speed bump across road
  for (let i = -5; i <= 5; i++) {
    m.box(i % 2 ? ink : gold, i * 19, 3.2, 0, 19, 6.4, 18)
  }
  // Roadside yellow warning posts
  for (const s of [-1, 1]) {
    m.drum(ink, s * 116, 16, 0, 3, 3.5, 32, 8)
    m.oval(gold, s * 116, 35, 0, 11, 11, 4)
    m.oval(red, s * 116, 35, 2.2, 7.5, 7.5, 2.5)
  }
  g.add(m.mesh())
  return g
}

function createBusStopArch() {
  const g = new Group()
  const m = new Model()
  // Checkered finish line strip on the asphalt
  for (let j = -7; j <= 7; j++) {
    m.box(j % 2 ? ink : cream, j * 14, 1.3, 0, 14, 1.2, 14)
    m.box(j % 2 ? cream : ink, j * 14, 1.3, 14, 14, 1.2, 14)
  }
  // Overhead turquoise & yellow Istanbul DURAK gantry
  for (const s of [-1, 1]) {
    m.drum('#1b86bf', s * 124, 54, 0, 6, 7, 108, 10)
    m.box(gold, s * 124, 106, 0, 18, 12, 18)
  }
  m.box('#1672ab', 0, 106, 0, 264, 18, 14)
  m.box(gold, 0, 116, 0, 268, 5, 16)
  for (let i = -5; i <= 5; i++) {
    m.oval(i % 2 ? red : gold, i * 22, 93, 6, 7, 9, 3)
  }
  g.add(m.mesh())
  return g
}

function createTree(variant: number) {
  const m = new Model()
  m.drum('#73452c', 0, 14, 0, 4.5, 6.5, 28, 8)
  if (variant % 2 === 0) {
    m.oval('#1b8f5c', 0, 38, 0, 24, 22, 24)
    m.oval('#46be56', -8, 46, 6, 15, 14, 15)
    m.oval('#9de648', -6, 54, 8, 9, 7, 9)
  } else {
    // Mediterranean umbrella pine
    m.drum('#73452c', 0, 28, 0, 3.8, 5.5, 56, 8)
    m.oval('#1d8753', 0, 60, 0, 29, 13, 29)
    m.oval('#4ac25a', 6, 67, 4, 20, 9, 20)
  }
  return m.mesh()
}

function createHouse(variant: number) {
  const m = new Model()
  const walls = ['#ffe3a6', '#ff9b72', '#7de0d4', '#ffd06b']
  const w = walls[variant % walls.length]
  m.box(w, 0, 28, 0, 52, 56, 46)
  m.box('#dc452a', 0, 60, 0, 58, 10, 52)
  m.box('#f25c38', 0, 68, 0, 44, 8, 40)
  for (let i = 0; i < 5; i++) {
    m.box(i % 2 ? cream : red, -20 + i * 10, 20, 26, 10, 4, 14)
  }
  for (const dx of [-12, 12]) {
    m.box(ink, dx, 40, 23.5, 11, 13, 2)
    m.box(cream, dx, 33, 24.5, 13, 2.5, 4)
  }
  return m.mesh()
}

export type HighwayBus = {
  x: number
  v: number
  d: number
  flash: number
  crossed: number
}

export type HighwayView = {
  time: number
  us: HighwayBus
  other: HighwayBus
  steering: boolean
  braking: boolean
  boost: number
  road: (d: number) => number
  route: { d: number; dir: number }[]
  crossings: number[]
  leg: number
}

const projectVec = new Vector3()
const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 415, 455)
camera.lookAt(0, 0, -108)
camera.updateMatrixWorld()

export function projectHighway(x: number, dz: number, y = 16) {
  const p = projectVec.set(x - 195, y, -dz * scaleZ).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function createHighway() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#22a8f0'],
    [0.55, '#7ee0ff'],
    [1, '#e8fbff'],
  ])
  scene.fog = new Fog('#a6e4ff', 660, 1320)

  // Green rolling ground + Bosphorus coastal sea right along the scenic right side
  const grass = new Mesh(
    new PlaneGeometry(2200, 1800),
    new MeshLambertMaterial({ color: '#78be4b' }),
  )
  grass.rotation.x = -Math.PI / 2
  grass.position.set(0, -0.5, -340)
  scene.add(grass)

  const shore = new Mesh(
    new PlaneGeometry(42, 1800),
    new MeshLambertMaterial({ color: '#ffe5ad' }),
  )
  shore.rotation.x = -Math.PI / 2
  shore.position.set(222, -0.35, -340)
  scene.add(shore)

  const sea = new Mesh(
    new PlaneGeometry(900, 1800),
    new MeshLambertMaterial({ color: '#1bb2e8' }),
  )
  sea.rotation.x = -Math.PI / 2
  sea.position.set(685, -0.25, -340)
  scene.add(sea)

  // Tiny 3D coastal sailboats bobbing in the Bosphorus
  const boats = [0, 1, 2].map((i) => {
    const bm = new Model()
    bm.oval(cream, 0, 3, 0, 9, 4, 22)
    bm.box(red, 0, 5, 0, 10, 2, 24)
    bm.drum(ink, 0, 18, 0, 0.8, 1, 28, 6)
    bm.box(cream, 0, 20, -6, 1.5, 22, 14)
    const boat = bm.mesh()
    scene.add(boat)
    return { boat, offset: 295 + i * 38, idx: i }
  })

  const ribbon = createRoadRibbon()
  scene.add(ribbon.mesh)

  // Dashed center line markers
  const dashMat = new MeshBasicMaterial({ color: '#eef2d8' })
  const dashGeo = new PlaneGeometry(6, 26)
  const dashes = Array.from({ length: 24 }, () => {
    const d = new Mesh(dashGeo, dashMat)
    d.rotation.x = -Math.PI / 2
    d.position.y = 1.1
    scene.add(d)
    return d
  })

  // Roadside trees & colorful Istanbul coastal houses on the left bank
  const rng = random(707)
  const trees = Array.from({ length: 24 }, (_, i) => {
    const side = i % 2 ? 1 : -1
    const tree = side < 0 && i % 4 === 0 ? createHouse(i) : createTree(i)
    const offset = side * (side < 0 && i % 4 === 0 ? 184 : 160 + rng() * 44)
    scene.add(tree)
    return { tree, offset, idx: Math.floor(i / 2) }
  })

  // Pooled 3D barriers + shortcut chevrons
  const barriers = Array.from({ length: 4 }, () => {
    const b = createBarrier()
    const pad = createShortcutPad()
    b.visible = pad.visible = false
    scene.add(b, pad)
    return { b, pad }
  })

  const bump = createSpeedBump()
  bump.visible = false
  scene.add(bump)

  const arch = createBusStopArch()
  arch.visible = false
  scene.add(arch)

  // Two 3D dolmuş minibuses + ground shadows
  const shadowMat = shadow()
  const buses = [0, 1].map((team) => {
    const v = createDolmus(team)
    const sh = new Mesh(new PlaneGeometry(74, 114), shadowMat)
    sh.rotation.x = -Math.PI / 2
    sh.position.y = 1.2
    scene.add(v.root, sh)
    return { ...v, sh, prevX: team ? 234 : 157 }
  })

  return (c: C, v: HighwayView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time
    const baseD = v.us.d

    // Gentle camera follow + dynamic FOV speed rush during shortcut boosts!
    const targetFov = still ? 41 : 41 + clamp(v.boost * 5.2, 0, 5.2)
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * 0.2
      camera.updateProjectionMatrix()
    }
    const lookX = (v.road(baseD + 75) - 195) * 0.14
    camera.position.set(lookX * 0.45, 415, 455)
    camera.lookAt(lookX, 0, -108)
    camera.updateMatrixWorld()

    ribbon.update(baseD, v.road)

    // Scroll dashed centerline
    const dashStep = 34
    const startDash = Math.floor((baseD - 100) / dashStep) * dashStep
    dashes.forEach((d, i) => {
      const wd = startDash + i * dashStep
      const z = -(wd - baseD) * scaleZ
      d.visible = z > zFar && z < zNear
      if (!d.visible) return
      d.position.set(v.road(wd) - 195, 1.1, z)
    })

    // Scroll roadside trees & sailboats
    const treeStep = 72
    const baseTree = Math.floor((baseD - 90) / treeStep)
    trees.forEach(({ tree, offset, idx }) => {
      const wd = (baseTree + idx) * treeStep
      const z = -(wd - baseD) * scaleZ
      tree.visible = z > zFar && z < zNear
      if (!tree.visible) return
      tree.position.set(v.road(wd) - 195 + offset, 0, z)
    })
    const boatStep = 260
    const baseBoat = Math.floor((baseD - 100) / boatStep)
    boats.forEach(({ boat, offset, idx }) => {
      const wd = (baseBoat + idx) * boatStep
      const z = -(wd - baseD) * scaleZ
      boat.visible = z > zFar && z < zNear
      if (!boat.visible) return
      boat.position.set(offset, 1.5 + Math.sin(t * 2.8 + idx) * 1.4, z)
      boat.rotation.z = Math.sin(t * 2.2 + idx) * 0.08
    })

    // Visible barriers
    let bi = 0
    for (const o of v.route) {
      const dz = o.d - baseD
      if (dz < -80 || dz > 490 || bi >= barriers.length) continue
      const z = -dz * scaleZ
      const cx = v.road(o.d) - 195
      const { b, pad } = barriers[bi++]
      b.visible = pad.visible = true
      b.position.set(cx + o.dir * 52, 0, z)
      pad.position.set(cx - o.dir * 51, 0, z)
      pad.scale.setScalar(1 + Math.sin(t * 8 + bi) * 0.08)
    }
    while (bi < barriers.length) {
      barriers[bi].b.visible = barriers[bi].pad.visible = false
      bi++
    }

    // Upcoming speed bump
    const nextBump = v.crossings.find((d) => d > baseD - 40 && d < baseD + 490)
    bump.visible = nextBump !== undefined
    if (nextBump !== undefined) {
      bump.position.set(v.road(nextBump) - 195, 0, -(nextBump - baseD) * scaleZ)
    }

    // Upcoming bus stop finish line
    const stopD = (v.us.crossed + 1) * v.leg
    const stopDz = stopD - baseD
    arch.visible = stopDz > -60 && stopDz < 490
    if (arch.visible) {
      arch.position.set(v.road(stopD) - 195, 0, -stopDz * scaleZ)
    }

    // Update both 3D dolmuş minibuses
    const pairs: [HighwayBus, number][] = [
      [v.us, 0],
      [v.other, 1],
    ]
    for (const [bus, idx] of pairs) {
      const b3 = buses[idx]
      const dz = bus.d - baseD
      const z = -dz * scaleZ
      const visible = idx === 0 || (dz > -110 && dz < 490)
      b3.root.visible = b3.sh.visible = visible
      if (!visible) continue

      const x = bus.x - 195
      const vx = clamp((bus.x - b3.prevX) * 0.25, -1, 1)
      b3.prevX = bus.x

      const hitShake = bus.flash > 0 ? Math.sin(t * 42) * 0.2 : 0
      const rumble = bus.v > 4 && !still ? Math.sin(t * 28 + idx * 2) * 0.9 : 0
      b3.root.position.set(x, rumble, z)
      b3.body.rotation.set(
        idx === 0 && v.braking ? -0.07 : clamp(bus.v / 1600, 0, 0.06),
        -vx * 0.14 + hitShake,
        vx * 0.14 + hitShake,
      )
      b3.sh.position.set(x + 3, 1.2, z + 3)

      // Brake light glow
      const braking = idx === 0 ? v.braking || bus.flash > 0 : bus.flash > 0
      b3.brakeMat.emissiveIntensity = braking ? 1.8 : 0.2

      // Spin wheels
      const wheelRot = -bus.d * 0.14
      b3.wheels.forEach((w) => {
        w.rotation.x = wheelRot
      })

      // Active driver sits cleanly in the open sunroof; teammates swap at Durak 1 & 2!
      const driverId = idx === 0 ? (v.steering ? 0 : 1) : bus.crossed === 1 ? 3 : 2
      b3.drivers.forEach((d) => {
        d.body.visible = d.id === driverId
        if (d.body.visible) {
          d.body.position.set(0, 29, 2)
          d.body.scale.setScalar(0.56)
          d.pose(t, bus.v / 120, clamp(-vx, -1, 1), 0, 0, bus.flash > 0 ? 0.8 : 0, 0)
        }
      })

      // Glowing golden turbo flame on shortcut boost
      b3.flame.visible = !still && idx === 0 && v.boost > 0.05
      if (b3.flame.visible) {
        const f = 0.85 + Math.sin(t * 44) * 0.25
        b3.flame.scale.set(f, f * 0.7, 1.8 + v.boost * 1.4)
      }

      // Animated exhaust puffs when moving
      b3.puffs.forEach((p, pi) => {
        const phase = (t * 2.4 + pi / 3 + idx * 0.4) % 1
        p.visible = !still && bus.v > 24
        p.position.set(16 + Math.sin(t * 8 + pi) * 3, 5 + phase * 8, 50 + phase * 38)
        const s = Math.sin(phase * Math.PI) * (0.6 + phase * 1.1)
        p.scale.setScalar(Math.max(0.01, s))
      })
    }

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createHighway> | undefined
export function drawHighway(c: C, view: HighwayView) {
  draw ??= createHighway()
  draw(c, view)
}
