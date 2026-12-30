import {
  CylinderGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  SphereGeometry,
  TorusGeometry,
  Vector2,
} from 'three'
import { W, H, clamp, random } from '../engine.ts'
import type { C } from '../art.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, skyTexture } from './stage.ts'

const cream = '#fff8e7',
  ink = '#162544',
  yellow = '#ffc618',
  amber = '#e89b0a',
  red = '#eb3326',
  seatBlue = '#2678d6',
  seatDark = '#154d96'

function bosphorusView() {
  const group = new Group()
  const m = new Model()
  const rng = random(311)

  // Sparkling Bosphorus strait framed cleanly through the front windshield
  m.box('#16a4de', 0, 26, -475, 1300, 76, 40)
  for (let i = 0; i < 48; i++) {
    m.box('#92f5ff', (rng() - 0.5) * 960, 12 + rng() * 44, -452, 18 + rng() * 34, 2.2, 2)
  }

  // Far Istanbul hills & colorful Bosphorus skyline above the waterline
  m.box('#5cb868', 0, 68, -520, 1300, 34, 30)
  for (let i = -11; i <= 11; i++) {
    const x = i * 42
    const h = 18 + Math.floor(rng() * 24)
    m.box(['#ffe6ad', '#ffc37a', '#ff8e6b', '#8ce0d2'][i & 3], x, 64 + h / 2, -502, 32, h, 20)
    m.box('#de4a30', x, 65 + h, -502, 36, 6, 22)
  }

  // Iconic Mosque silhouette (left-center)
  m.box('#fff4d8', -86, 84, -508, 58, 28, 24)
  m.oval('#7ea0ba', -86, 102, -508, 26, 18, 22)
  m.drum('#ffe066', -86, 123, -508, 1, 2.2, 8, 8)
  for (const dx of [-36, 36]) {
    m.drum('#fff4d8', -86 + dx, 106, -508, 2.8, 3.8, 62, 10)
    m.drum('#5b7c96', -86 + dx, 142, -508, 0.8, 4, 12, 10)
  }

  // Maiden's Tower (Kız Kulesi) on an islet floating in the Bosphorus
  m.oval('#e0caa0', 78, 48, -440, 30, 5, 16)
  m.box('#fff6de', 78, 58, -440, 28, 16, 14)
  m.box('#de4a30', 78, 67, -440, 31, 4, 16)
  m.drum('#fff6de', 78, 80, -440, 7.5, 8.5, 28, 12)
  m.drum('#4e6e88', 78, 99, -440, 1, 9.5, 12, 12)
  m.drum('#ffcf24', 78, 107, -440, 0.8, 1.6, 6, 8)

  // Distant Bosphorus Suspension Bridge towers behind the skyline
  for (const bx of [-185, 185]) {
    m.box('#eef5f9', bx, 108, -532, 9, 98, 8)
    m.box(cream, bx, 138, -532, 18, 4, 8)
  }
  m.box('#e2eff5', 0, 74, -532, 460, 5, 6)
  m.stroke(cream, 1.8, [-185, 152, -532], [-92, 102, -532], [0, 86, -532], [92, 102, -532], [185, 152, -532])

  // Puffy clouds
  for (let i = -3; i <= 3; i++) {
    const cx = i * 145 + 30
    const cy = 152 + Math.sin(i * 2.4) * 18
    m.oval(cream, cx, cy, -540, 48, 13, 12)
    m.oval(cream, cx - 18, cy + 9, -540, 22, 16, 12)
    m.oval(cream, cx + 14, cy + 11, -540, 26, 18, 12)
  }

  group.add(m.mesh())

  // Tiny passing white Turkish vapur on the Bosphorus
  const fm = new Model()
  fm.box(cream, 0, 5, 0, 44, 10, 11)
  fm.box(ink, 0, 1.5, 0, 46, 3.5, 12)
  fm.box('#ff9d2e', 0, 10, 0, 48, 2, 12)
  fm.drum('#ffcb1c', -4, 15, 0, 3, 3.5, 8, 10)
  fm.drum(ink, -4, 19.5, 0, 3.4, 3.4, 2.5, 10)
  const boat = fm.mesh()
  boat.position.set(-70, 48, -432)
  group.add(boat)

  return { group, boat }
}

function busCabin() {
  const cabin = new Group()
  const m = new Model()

  // Ribbed dark aisle floor
  m.box('#35455e', 0, -108, -20, 280, 10, 420)
  for (let z = -190; z <= 140; z += 26) {
    m.box('#4e6485', 0, -102.5, z, 118, 1.5, 8)
  }

  // Side walls & yellow ceiling shell
  m.box(yellow, 0, 152, -30, 310, 18, 430)
  m.box(amber, 0, 142, -30, 290, 6, 430)
  for (const s of [-1, 1]) {
    // Lower side wall panels
    m.box(yellow, s * 144, -44, -30, 18, 136, 420)
    // Upper roof rail
    m.box(yellow, s * 136, 126, -30, 24, 36, 420)
    // Window mullions
    for (const z of [-195, -95, 10, 115]) {
      m.box(yellow, s * 142, 46, z, 16, 158, 16)
      m.box(ink, s * 136, 46, z, 4, 150, 18)
    }
    // Chrome handrail tubes along ceiling
    m.box('#dce8f5', s * 74, 130, -25, 5, 5, 360)

    // Rows of padded blue commuter seats
    for (const z of [-130, -52, 26, 104]) {
      m.box(seatDark, s * 98, -74, z, 72, 22, 54)
      m.box(seatBlue, s * 96, -58, z, 70, 18, 52)
      m.box(seatDark, s * 102, -16, z - 20, 66, 76, 14)
      m.box(seatBlue, s * 98, -14, z - 14, 62, 70, 12)
      m.oval('#439cf2', s * 98, 22, z - 14, 28, 10, 8)
      m.box(yellow, s * 62, -46, z + 14, 8, 42, 12)
    }
  }

  // Front windshield frame & dashboard
  m.box(yellow, 0, -44, -206, 300, 136, 24)
  m.box('#22334f', 0, 18, -198, 272, 18, 26)
  m.box(yellow, 0, 136, -206, 300, 38, 24)
  m.box(ink, 0, 26, -203, 276, 6, 8)
  m.box(ink, 0, 118, -203, 276, 6, 8)
  for (const s of [-1, 1]) {
    m.box(ink, s * 134, 72, -203, 8, 98, 8)
  }
  // Windshield header sunstrip
  m.box('#1d6ca8', 0, 112, -207, 262, 12, 2)

  cabin.add(m.mesh())

  // Swinging hanging grab straps (tutamak)
  const straps: Group[] = []
  for (const s of [-1, 1]) {
    for (const z of [-115, -35, 45]) {
      const strap = new Group()
      strap.position.set(s * 74, 130, z)
      const sm = new Model()
      sm.box(ink, 0, -14, 0, 5, 28, 4)
      const ring = new TorusGeometry(13, 3.2, 8, 18)
      sm.part(ring, yellow, 0, -36, 0)
      sm.box(amber, 0, -48, 0, 16, 4, 5)
      strap.add(sm.mesh())
      cabin.add(strap)
      straps.push(strap)
    }
  }

  // Swinging red charm from front mirror
  const charm = new Group()
  charm.position.set(0, 118, -186)
  const cm = new Model()
  cm.box(ink, 0, -10, 0, 2, 20, 2)
  cm.oval('#2680eb', 0, -24, 0, 8.5, 8.5, 4)
  cm.oval('#ffffff', 0, -24, 2.2, 5.2, 5.2, 2.6)
  cm.oval('#5ce1ff', 0, -24, 3.6, 3.2, 3.2, 1.8)
  cm.oval(ink, 0, -24, 4.6, 1.6, 1.6, 1.2)
  charm.add(cm.mesh())
  cabin.add(charm)

  // Dashboard turn indicator lamps (left/right amber blinkers!)
  const blinkers = [-1, 1].map((s) => {
    const mat = new MeshBasicMaterial({ color: '#ffae14', transparent: true, opacity: 0.22 })
    const lamp = new Mesh(new PlaneGeometry(26, 10), mat)
    lamp.position.set(s * 96, 18, -184)
    cabin.add(lamp)
    return { s, mat }
  })

  // Roadside trees zipping past OUTSIDE the left & right windows so you feel the bus moving!
  const passingTrees: { mesh: Mesh; side: number; idx: number }[] = []
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? 1 : -1
    const tm = new Model()
    tm.drum('#6b4128', 0, 22, 0, 5, 6, 44, 8)
    tm.oval('#2aa85a', 0, 58, 0, 26, 26, 26)
    tm.oval('#6bd649', -6, 68, 6, 16, 14, 16)
    const mesh = tm.mesh()
    cabin.add(mesh)
    passingTrees.push({ mesh, side, idx: Math.floor(i / 2) })
  }

  return { cabin, straps, charm, blinkers, passingTrees }
}

function tulipGlass() {
  const root = new Group()

  // Classic red-and-white Turkish tea saucer
  const saucer = new Model()
  saucer.drum(cream, 0, 2, 0, 28, 20, 4.5, 24)
  saucer.drum(red, 0, 4.5, 0, 22, 18, 1.2, 24)
  saucer.drum(cream, 0, 5.2, 0, 14, 14, 0.9, 24)
  root.add(saucer.mesh(0.85))

  // Iconic ince belli tulip profile
  const profile = [
    new Vector2(0.1, 4.8),
    new Vector2(13.5, 5.5),
    new Vector2(17.5, 16),
    new Vector2(15.2, 28),
    new Vector2(11.8, 39),
    new Vector2(13.8, 51),
    new Vector2(16.8, 61),
    new Vector2(16.2, 62),
  ]
  const glassGeo = new LatheGeometry(profile, 28)
  const glassMat = new MeshPhongMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.36,
    shininess: 120,
    specular: '#ffffff',
    depthWrite: false,
  })
  const shell = new Mesh(glassGeo, glassMat)
  shell.renderOrder = 3
  root.add(shell)

  // Rim highlight, glossy vertical specular streak & crisp glass base
  const trim = new Model()
  trim.hoop('#ffffff', 0, 61.5, 0, 16.5, 1.25)
  trim.stroke('#ffffff', 1.35, [-11.5, 53, 11.5], [-8.8, 37, 10.6], [-11.8, 19, 12.2])
  trim.drum('#d5e8f2', 0, 6.2, 0, 13.8, 13, 3.2, 24)
  root.add(trim.mesh())

  // Dynamic 3D amber-crimson tea inside
  const teaGroup = new Group()
  teaGroup.position.set(0, 8, 0)
  const teaProfile = [
    new Vector2(0.1, 0),
    new Vector2(12.2, 0.5),
    new Vector2(15.6, 11),
    new Vector2(13.4, 22),
    new Vector2(10.6, 33),
    new Vector2(12.4, 44),
    new Vector2(14.1, 49),
    new Vector2(0.1, 49),
  ]
  const teaMat = new MeshPhongMaterial({
    color: '#8f1907',
    emissive: '#3b0902',
    emissiveIntensity: 0.42,
    specular: '#ff9642',
    shininess: 78,
  })
  const teaMesh = new Mesh(new LatheGeometry(teaProfile, 24), teaMat)
  teaGroup.add(teaMesh)

  // Bright amber top meniscus
  const topDisc = new Mesh(
    new CylinderGeometry(13.4, 13.4, 2.4, 24),
    new MeshPhongMaterial({ color: '#ff7b14', emissive: '#8c2804', emissiveIntensity: 0.45, shininess: 85 }),
  )
  topDisc.position.y = 48.2
  teaGroup.add(topDisc)
  root.add(teaGroup)

  // Cute expressive face on the front of the glass
  const happy = new Model()
  for (const s of [-1, 1]) happy.oval(cream, s * 5.2, 28, 15.8, 2.1, 3.1, 1.2)
  happy.stroke(cream, 1.2, [-4.2, 21.5, 16], [0, 18.8, 16.6], [4.2, 21.5, 16])
  const happyFace = happy.mesh()
  happyFace.renderOrder = 4

  const worried = new Model()
  for (const s of [-1, 1]) worried.oval(cream, s * 5.2, 28, 15.8, 2.3, 3.2, 1.2)
  worried.stroke(cream, 1.2, [-4.2, 19.2, 16], [0, 22.2, 16.6], [4.2, 19.2, 16])
  const worriedFace = worried.mesh()
  worriedFace.visible = false
  worriedFace.renderOrder = 4
  root.add(happyFace, worriedFace)

  // Rising soft steam puffs + 3D spill droplets when tea sloshes over the rim
  const steamMat = new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.42 })
  const puffs = [0, 1, 2].map(() => {
    const p = new Mesh(new SphereGeometry(4.2, 10, 8), steamMat)
    root.add(p)
    return p
  })
  const dropMat = new MeshPhongMaterial({ color: '#c4320c', specular: '#ffa540', shininess: 80 })
  const drops = [0, 1, 2].map(() => {
    const d = new Mesh(new SphereGeometry(3.2, 8, 6), dropMat)
    d.visible = false
    root.add(d)
    return d
  })

  return {
    root,
    update(fill: number, slosh: number, t: number, offset: number, danger: number) {
      const h = Math.max(0.03, fill)
      teaGroup.visible = fill > 0.01
      teaGroup.scale.set(1, h, 1)
      teaGroup.rotation.z = clamp(-slosh * 0.16, -0.38, 0.38)
      // Brink wobble when sliding near tray edge
      root.rotation.z = danger > 0 ? Math.sin(t * 28 + offset * 4) * danger * 0.16 : 0
      happyFace.visible = fill > 0.55 && danger < 0.45
      worriedFace.visible = !happyFace.visible
      puffs.forEach((p, i) => {
        const phase = (t * 0.72 + i / 3 + offset) % 1
        p.visible = fill > 0.15
        p.position.set(Math.sin(t * 2.8 + i * 2 + offset) * 5, 65 + phase * 32, 0)
        const s = Math.sin(phase * Math.PI) * (0.65 + phase * 0.65)
        p.scale.setScalar(Math.max(0.01, s))
      })
      drops.forEach((d, i) => {
        d.visible = fill > 0.02 && danger > 0.25
        if (!d.visible) return
        const ph = (t * 3.1 + i / 3 + offset) % 1
        const side = slosh >= 0 ? -1 : 1
        d.position.set(side * (14 + ph * 22), 58 + Math.sin(ph * Math.PI) * 16 - ph * ph * 28, 4)
        d.scale.setScalar(Math.max(0.1, 1 - ph * 0.7))
      })
    },
  }
}

function trayAssembly() {
  const pivot = new Group()
  const m = new Model()

  // Gleaming silver metal serving tray
  m.box('#8fa6ba', 0, -5, 0, 206, 8, 86)
  m.box('#dce8f2', 0, 0, 0, 200, 4, 80)
  m.box('#ffffff', 0, 2.2, -22, 190, 1.5, 10)
  // Raised tray edge walls
  m.box('#c0d2e2', 0, 4, -42, 206, 8, 5)
  m.box('#c0d2e2', 0, 4, 42, 206, 8, 5)
  for (const s of [-1, 1]) m.box('#c0d2e2', s * 102, 4, 0, 6, 8, 86)
  // Separate cat paws with crisp cartoon outlines so they pop in front of the silver tray
  const trayMesh = m.mesh()
  pivot.add(trayMesh)
  const paws = new Model()
  for (const s of [-1, 1]) {
    paws.oval('#ff9a1c', s * 68, -11, 44, 18, 16, 15)
    paws.oval('#ffd3a8', s * 68, -12, 54, 10, 8, 6)
    paws.oval('#ff8878', s * 68, -15, 57, 6.2, 4.4, 3)
    for (const tx of [-7, 0, 7]) {
      paws.oval('#ff9c8a', s * 68 + tx, -5 - Math.abs(tx) * 0.12, 56, 3.4, 4.2, 3)
    }
    paws.drum('#f02929', s * 72, -28, 48, 13, 14, 14, 14, -s * 0.25)
    paws.hoop(cream, s * 70, -21, 47, 13.5, 1.6)
  }
  pivot.add(paws.mesh(1.1))

  const glasses = [-1, 1].map((d) => {
    const g = tulipGlass()
    g.root.position.set(d * 38, 2, 0)
    pivot.add(g.root)
    return { d, ...g }
  })

  return { pivot, glasses }
}

export type TeaBusView = {
  time: number
  tilt: number
  force: number
  pos: number
  v: number
  fill: number
  warn: number
}

function createTeaBus() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1fa5ef'],
    [0.55, '#68dcff'],
    [1, '#dff9ff'],
  ])

  const camera = new PerspectiveCamera(49, W / H, 5, 1800)
  camera.position.set(0, 26, 336)
  camera.lookAt(0, 6, -120)

  const outside = bosphorusView()
  const { cabin, straps, charm, blinkers, passingTrees } = busCabin()
  const { pivot, glasses } = trayAssembly()

  pivot.position.set(0, -14, 52)
  pivot.scale.setScalar(0.6)
  scene.add(outside.group, cabin, pivot)

  // Bottom solid deck mask behind the 2D control console so there's zero distraction
  const consoleBg = new Mesh(
    new PlaneGeometry(520, 260),
    new MeshBasicMaterial({ color: '#102845' }),
  )
  consoleBg.position.set(0, -206, 95)
  scene.add(consoleBg)

  return (c: C, v: TeaBusView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    // Bus road rumble + turn sway
    const rumble = still ? 0 : Math.sin(t * 16) * 1.1
    camera.position.y = 26 + rumble
    camera.rotation.z = -v.force * 0.042

    // Pan outside Bosphorus view as bus curves
    outside.group.position.x = -v.force * 26 + Math.sin(t * 0.35) * 32
    outside.boat.position.x = -110 + ((t * 16) % 230)
    outside.boat.position.y = 48 + Math.sin(t * 3.2) * 1.1

    // Zip roadside trees past side windows
    passingTrees.forEach(({ mesh, side, idx }) => {
      const z = (((t * 320 + idx * 165) % 495) - 260)
      mesh.position.set(side * 198, -14, z)
    })

    // Flash dashboard turn indicators before sharp turns
    const flash = Math.sin(t * 22) > 0 ? 1 : 0.3
    blinkers.forEach(({ s, mat }) => {
      const active = (v.warn > 0 && s < 0) || (v.warn < 0 && s > 0)
      mat.opacity = active ? flash : 0.14
    })

    // Swinging grab straps & evil-eye charm react to inertia
    straps.forEach((s, i) => {
      s.rotation.z = clamp(-v.force * 0.38 + Math.sin(t * 4.5 + i * 0.9) * 0.05, -0.58, 0.58)
    })
    charm.rotation.z = clamp(-v.force * 0.45 + Math.sin(t * 5.2) * 0.08, -0.65, 0.65)

    // Tray tilt & sliding glasses
    pivot.rotation.z = -(0.21 * v.tilt + 0.065 * v.force)
    pivot.position.y = -14 + rumble * 0.55

    const danger = clamp((Math.abs(v.pos + 0.2 * v.v) - 0.56) / 0.35, 0, 1)
    glasses.forEach((g, i) => {
      g.root.position.x = g.d * 40 + v.pos * 44
      g.update(v.fill, v.v, t, i * 0.5, danger)
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createTeaBus> | undefined
export function drawTeaBus(c: C, view: TeaBusView) {
  draw ??= createTeaBus()
  draw(c, view)
}
