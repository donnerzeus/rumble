import {
  AmbientLight,
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Shape,
  SRGBColorSpace,
} from 'three'
import { W, H, clamp, random } from '../engine.ts'
import type { C } from '../art.ts'
import { Model } from './model.ts'
import { reduced, render } from './stage.ts'

const focal = 1050
const cream = '#fff7df',
  ink = '#142342',
  gold = '#ffd624',
  red = '#f0392c',
  green = '#4dd648',
  orange = '#ff8614'

function woodCounter() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const c = canvas.getContext('2d')!,
    rng = random(913)
  c.fillStyle = '#53251f'
  c.fillRect(0, 0, 512, 512)
  for (let row = 0; row < 10; row++) {
    const y = row * 52
    c.fillStyle = row % 2 ? '#8f432b' : '#a34f31'
    c.fillRect(0, y + 2, 512, 48)
    c.fillStyle = '#cf784f55'
    c.fillRect(0, y + 3, 512, 4)
    c.fillStyle = '#3d191566'
    c.fillRect(0, y + 45, 512, 5)
    for (let i = 0; i < 14; i++) {
      const gx = rng() * 480,
        gy = y + 8 + rng() * 34
      c.fillStyle = i % 2 ? '#6b2c1d40' : '#f4ae7838'
      c.fillRect(gx, gy, 32 + rng() * 74, 2)
    }
    for (const bx of [18, 494]) {
      c.beginPath()
      c.arc(bx, y + 26, 4.2, 0, Math.PI * 2)
      c.fillStyle = '#ffbe6e'
      c.fill()
      c.strokeStyle = '#471d18'
      c.lineWidth = 1.5
      c.stroke()
    }
  }
  const glow = c.createRadialGradient(256, 250, 30, 256, 250, 290)
  glow.addColorStop(0, '#ffd88438')
  glow.addColorStop(1, '#12081675')
  c.fillStyle = glow
  c.fillRect(0, 0, 512, 512)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  return map
}

function questionTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const c = canvas.getContext('2d')!
  c.fillStyle = '#22406a'
  c.fillRect(0, 0, 128, 128)
  c.strokeStyle = '#4682b4'
  c.lineWidth = 6
  c.strokeRect(10, 10, 108, 108)
  c.font = '1000 76px "Nunito Variable", sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.lineWidth = 8
  c.strokeStyle = '#0f1f3a'
  c.strokeText('?', 64, 68)
  c.fillStyle = '#8ad0f7'
  c.fillText('?', 64, 68)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  return map
}

function starGeometry(outer: number, inner: number, depth: number) {
  const s = new Shape()
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5
    const r = i % 2 ? inner : outer
    const x = Math.sin(a) * r,
      y = Math.cos(a) * r
    if (i === 0) s.moveTo(x, y)
    else s.lineTo(x, y)
  }
  s.closePath()
  const g = new ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.7, bevelThickness: 0.7, bevelSegments: 2 })
  g.translate(0, 0, -depth / 2)
  return g
}

function foodModel(id: number) {
  const m = new Model()
  switch (id) {
    case 0: // Elma
      m.oval('#f42c24', -5, -2, 0, 18, 21, 18, 0.08)
      m.oval('#ff3c30', 5, -2, 0, 18, 21, 18, -0.08)
      m.oval('#ffa38c', -10, 6, 13, 4.5, 7, 3.2, 0.35)
      m.stroke('#522b1d', 2.4, [0, 14, 0], [1, 21, 0], [4, 27, 1])
      m.oval(green, 10, 21, 2, 10, 5.2, 3.2, 0.32)
      break
    case 1: // Balık
      m.oval('#62ecff', -4, 0, 0, 22, 15, 13)
      m.oval('#229cd8', -2, 12, -1, 10, 6, 4, -0.2)
      m.oval('#229cd8', 21, 7, 0, 11, 7, 4, 0.55)
      m.oval('#229cd8', 21, -7, 0, 11, 7, 4, -0.55)
      m.oval('#1e8ac7', -2, -5, 11, 7, 4.2, 3, -0.3)
      m.oval(cream, -13, 4, 9.5, 5.2, 5.2, 3.5)
      m.oval(ink, -14.2, 4, 12.2, 2.7, 2.8, 1.8)
      m.stroke('#134f78', 1.4, [-3, 6, 11], [2, 0, 12], [-3, -6, 11])
      break
    case 2: // Limon
      m.oval('#ffe422', 0, 0, 0, 23, 16, 16, 0.55)
      m.oval('#ffd116', -19, -11, 0, 6, 5, 5, 0.55)
      m.oval('#ffd116', 19, 11, 0, 6, 5, 5, 0.55)
      m.oval('#fff9b8', -6, 7, 12, 8, 3.5, 3, 0.55)
      m.oval(green, 8, 18, 2, 10.5, 5, 3.2, -0.28)
      break
    case 3: {
      // Karpuz
      const rind = new Shape()
      rind.absarc(0, 8, 27, Math.PI, Math.PI * 2, false)
      rind.closePath()
      const gRind = new ExtrudeGeometry(rind, { depth: 12, bevelEnabled: true, bevelSize: 1.2, bevelThickness: 1.2, bevelSegments: 2 })
      gRind.translate(0, 0, -6)
      m.part(gRind, '#25ab4c', 0, 0, 0)
      const pith = new Shape()
      pith.absarc(0, 8, 22.8, Math.PI, Math.PI * 2, false)
      pith.closePath()
      const gPith = new ExtrudeGeometry(pith, { depth: 13.4, bevelEnabled: false })
      gPith.translate(0, 0, -6.7)
      m.part(gPith, cream, 0, 0, 0)
      const flesh = new Shape()
      flesh.absarc(0, 8, 20.2, Math.PI, Math.PI * 2, false)
      flesh.closePath()
      const gFlesh = new ExtrudeGeometry(flesh, { depth: 14.4, bevelEnabled: false })
      gFlesh.translate(0, 0, -7.2)
      m.part(gFlesh, '#ff3546', 0, 0, 0)
      for (const [sx, sy] of [
        [-10, -2],
        [0, -6],
        [10, -2],
        [-5, 2],
        [5, 2],
      ]) {
        m.oval(ink, sx, sy, 7.6, 1.9, 3, 1.4, sx * 0.04)
      }
      break
    }
    case 4: // Muz
      m.stroke('#ffe01e', 7.2, [-20, 6, 0], [-10, -10, 2], [4, -12, 3], [16, -2, 1], [20, 14, -1])
      m.stroke('#fff79e', 2.4, [-14, 0, 6], [-2, -9, 7], [11, -3, 6])
      m.oval('#59321b', 20, 17, -1, 3.6, 4.4, 3.6)
      m.oval('#59321b', -21, 8, 0, 3, 3, 3)
      break
    case 5: {
      // Peynir
      const tri = new Shape()
      tri.moveTo(-23, -15)
      tri.lineTo(24, -11)
      tri.lineTo(8, 20)
      tri.closePath()
      const g = new ExtrudeGeometry(tri, { depth: 16, bevelEnabled: true, bevelSize: 1.5, bevelThickness: 1.5, bevelSegments: 2 })
      g.translate(0, 0, -8)
      m.part(g, '#ffc91c', 0, 0, 0)
      for (const [hx, hy, r] of [
        [-10, -7, 4.3],
        [3, -5, 5],
        [14, -4, 3.6],
        [3, 7, 3.8],
      ]) {
        m.oval('#e6820e', hx, hy, 9.2, r, r, 2.2)
      }
      break
    }
    case 6: // Patlıcan
      m.oval('#7d3ea8', -4, -5, 0, 15, 22, 15, -0.58)
      m.oval('#914ec0', 8, 9, 0, 11, 14, 11, -0.58)
      m.oval('#c99cf0', -10, -5, 11, 3.6, 7.5, 2.8, -0.58)
      m.drum(green, 12, 16, 0, 5, 11, 8, 8, -0.58)
      m.stroke('#248c3c', 2.4, [13, 18, 0], [18, 24, 0], [15, 29, 0])
      break
    case 7: // Kiraz
      m.stroke('#2d7a36', 2.1, [-12, -4, 0], [-6, 10, 0], [2, 22, 0])
      m.stroke('#2d7a36', 2.1, [12, -4, 0], [9, 10, 0], [2, 22, 0])
      m.oval(green, 11, 20, 2, 10, 4.8, 3, -0.35)
      for (const d of [-1, 1]) {
        m.oval('#e61d46', d * 12, -10, 1, 12.5, 12.5, 12.5)
        m.oval('#ff9db3', d * 12 - 4, -5, 10.5, 3.2, 3.2, 2.2)
      }
      break
    case 8: // Havuç
      m.drum(orange, -3, -3, 0, 13.5, 2.2, 42, 14, -0.52)
      m.oval('#ffb347', -6, 0, 9, 3, 10, 2.5, -0.52)
      for (const y of [-6, 2, 9]) m.box('#c74d0b', -1 + y * 0.48, y, 8.8 - Math.abs(y) * 0.15, 9, 1.8, 2.4, 0)
      for (const a of [-0.95, -0.52, -0.1]) {
        m.oval(green, 11 + Math.sin(a) * 6, 19 + Math.cos(a) * 6, 0, 4.2, 12, 4, a)
      }
      break
  }
  const mesh = m.mesh(0.85)
  mesh.rotation.set(0.22, -0.24, 0)
  return mesh
}

function backdrop() {
  const group = new Group()
  // Twilight night sky
  const skyCanvas = document.createElement('canvas')
  skyCanvas.width = 64
  skyCanvas.height = 256
  const sc = skyCanvas.getContext('2d')!
  const grad = sc.createLinearGradient(0, 0, 0, 256)
  grad.addColorStop(0, '#0c1c42')
  grad.addColorStop(0.55, '#2b316b')
  grad.addColorStop(1, '#7a5492')
  sc.fillStyle = grad
  sc.fillRect(0, 0, 64, 256)
  const skyTex = new CanvasTexture(skyCanvas)
  skyTex.colorSpace = SRGBColorSpace
  const skyMesh = new Mesh(new PlaneGeometry(540, 280), new MeshBasicMaterial({ map: skyTex }))
  skyMesh.position.set(0, 240, -140)
  group.add(skyMesh)

  // Distant Istanbul skyline & Galata silhouette
  const m = new Model()
  const rng = random(404)
  for (let i = -8; i <= 8; i++) {
    const h = 30 + Math.floor(rng() * 44)
    m.box('#354f7a', i * 32, 132 + h / 2, -110, 31, h, 14)
    for (let w = -1; w <= 1; w++) {
      if (rng() > 0.35) m.box('#ffe89a', i * 32 + w * 8, 142 + (rng() * (h - 14)), -102, 4, 6, 1)
    }
  }
  // Galata Tower silhouette with warm lit gallery windows
  m.drum('#4e6288', 112, 178, -95, 13, 15, 76, 12)
  m.drum('#344568', 112, 224, -95, 1.5, 17, 26, 12)
  for (let w = -1; w <= 1; w++) m.box('#ffe58c', 112 + w * 5.5, 204, -81, 3, 6, 1)
  m.oval('#fff2b2', -138, 266, -125, 14, 14, 2)
  m.oval('#152452', -131, 270, -122, 12, 12, 2)
  for (let i = 0; i < 22; i++) {
    m.oval('#fff8d4', (rng() - 0.5) * 380, 200 + rng() * 115, -130, 1.9, 1.9, 1)
  }

  // Wooden bazaar counter
  const counter = new Mesh(new PlaneGeometry(470, 520), new MeshLambertMaterial({ map: woodCounter() }))
  counter.position.set(0, -104, -36)
  group.add(counter)

  // Counter front ledge lip
  m.box('#6a2f22', 0, 154, -28, 460, 14, 20)
  m.box('#b55c39', 0, 160, -24, 460, 6, 22)

  // 3D striped bazaar awning tucked cleanly under the top HUD so twilight skyline peeks through
  for (let i = -5; i <= 5; i++) {
    const x = i * 40
    const col = i % 2 ? red : cream
    m.box(col, x, 276, 14, 40, 34, 28)
    m.oval(col, x, 258, 22, 20, 10, 10)
  }
  m.box('#5a201b', 0, 294, 12, 460, 8, 32)
  group.add(m.mesh())

  // Warm glowing hanging festival bulbs under the awning
  const bulbs: Mesh[] = []
  const halos: Mesh[] = []
  const bulbMat = new MeshBasicMaterial({ color: '#fff5b8' })
  const haloMat = new MeshBasicMaterial({ color: '#ffcb47', transparent: true, opacity: 0.34 })
  const bulbModel = new Model()
  bulbModel.stroke('#2c1f2e', 1.4, [-210, 258, 26], [-100, 251, 28], [0, 248, 28], [100, 251, 28], [210, 258, 26])
  group.add(bulbModel.mesh())
  for (let i = -4; i <= 4; i++) {
    const bx = i * 44
    const by = 247 + Math.abs(i) * 2.1
    const b = new Mesh(starGeometry(5, 3.8, 3.5), bulbMat)
    b.position.set(bx, by, 30)
    const h = new Mesh(new PlaneGeometry(22, 22), haloMat)
    h.position.set(bx, by, 27)
    group.add(b, h)
    bulbs.push(b)
    halos.push(h)
  }

  // Hanging Turkish mosaic glass lanterns at the left & right corners of the stall
  const lanterns: Group[] = []
  for (const [side, glassCol, accent] of [
    [-1, '#ff5940', '#ffd84a'],
    [1, '#32d9f0', '#ffe45e'],
  ] as const) {
    const lg = new Group()
    lg.position.set(side * 176, 258, 34)
    const lm = new Model()
    lm.box('#2c1d24', 0, -10, 0, 2, 20, 2)
    lm.drum('#d99728', 0, -22, 0, 4, 8, 5, 10)
    lm.oval(glassCol, 0, -33, 0, 10, 12, 10)
    lm.hoop(accent, 0, -33, 0, 10.3, 1.4)
    lm.drum('#d99728', 0, -45, 0, 7, 3, 5, 10)
    lm.oval('#ffd84a', 0, -50, 0, 3, 4, 3)
    lg.add(lm.mesh())
    group.add(lg)
    lanterns.push(lg)
  }

  return { group, bulbs, halos, lanterns }
}

function createOrderShelf() {
  const m = new Model()
  m.box('#162442', 0, 200, -4, 350, 76, 12)
  m.box('#fff4cc', 0, 200, 0, 342, 68, 10)
  m.box('#e3bc7c', 0, 169, 4, 342, 6, 12)
  return m.mesh()
}

function createCrate(qMat: MeshLambertMaterial) {
  const root = new Group()
  const rim = new Model()
  // Outer wooden box + beveled dark frame
  rim.box(ink, 0, -2, -6, 100, 100, 18)
  rim.box('#8d4727', 0, 0, -2, 95, 95, 16)
  rim.box('#c7753e', 0, 0, 3, 91, 91, 6)
  root.add(rim.mesh())

  // Inner cushion with dynamic state color + soft food contact shadow
  const cushionMat = new MeshPhongMaterial({ color: '#fff4cc', shininess: 18 })
  const cushion = new Mesh(new PlaneGeometry(81, 81), cushionMat)
  cushion.position.set(0, 0, 6.5)
  root.add(cushion)

  const spotCanvas = document.createElement('canvas')
  spotCanvas.width = spotCanvas.height = 64
  const sc = spotCanvas.getContext('2d')!
  const sg = sc.createRadialGradient(32, 32, 2, 32, 32, 30)
  sg.addColorStop(0, '#5a2e1460')
  sg.addColorStop(1, '#5a2e1400')
  sc.fillStyle = sg
  sc.fillRect(0, 0, 64, 64)
  const foodShadow = new Mesh(
    new PlaneGeometry(56, 46),
    new MeshBasicMaterial({ map: new CanvasTexture(spotCanvas), transparent: true, depthWrite: false }),
  )
  foodShadow.position.set(3, -5, 7.2)
  root.add(foodShadow)

  // 3D lid that flips closed during memory phase
  const lid = new Group()
  const lidBox = new Model()
  lidBox.box('#1b3358', 0, 0, 0, 91, 91, 8)
  lidBox.box('#3e77a8', 0, 42, 4, 86, 4, 2)
  lidBox.box('#3e77a8', 0, -42, 4, 86, 4, 2)
  lidBox.box('#3e77a8', -42, 0, 4, 4, 86, 2)
  lidBox.box('#3e77a8', 42, 0, 4, 4, 86, 2)
  const qPlane = new Mesh(new PlaneGeometry(74, 74), qMat)
  qPlane.position.set(0, 0, 4.6)
  lid.add(lidBox.mesh(), qPlane)
  lid.position.set(0, 0, 11)
  root.add(lid)

  // Food holder inside the crate
  const holder = new Group()
  holder.position.set(0, 0, 16)
  root.add(holder)

  return { root, cushionMat, foodShadow, lid, holder, flip: 1 }
}

export type BazaarView = {
  time: number
  map: number[]
  order: number[]
  picked: number[]
  bad: number
  show: boolean
  spin: number
  hard: boolean
  rotating: boolean
}

function createBazaar() {
  const scene = new Scene()
  scene.background = new Color('#132044')
  const key = new DirectionalLight(0xfff1d6, 2.2)
  key.position.set(-140, 220, 420)
  const warm = new DirectionalLight(0xffd278, 0.95)
  warm.position.set(80, 160, 340)
  const fill = new HemisphereLight(0xeef6ff, 0x623b5a, 1.45)
  scene.add(key, warm, fill, new AmbientLight(0x3a2b4a, 0.35))

  const camera = new PerspectiveCamera((Math.atan(H / 2 / focal) * 360) / Math.PI, W / H, 20, 2200)
  camera.position.set(0, 0, focal)
  camera.lookAt(0, 0, 0)

  const env = backdrop()
  scene.add(env.group)

  // Top order shelf + 3D order food previews
  const shelf = createOrderShelf()
  scene.add(shelf)
  const orderSlots = [0, 1, 2].map(() => {
    const slot = new Group()
    const meshes = Array.from({ length: 9 }, (_, id) => {
      const mesh = foodModel(id)
      mesh.visible = false
      slot.add(mesh)
      return mesh
    })
    scene.add(slot)
    return { slot, meshes }
  })

  // Rotating circular turntable centered at screen (195, 349) -> world (0, -11)
  const turntable = new Group()
  turntable.position.set(0, H / 2 - 349, -12)
  const platter = new Group()
  const platterModel = new Model()
  platterModel.drum('#6b3222', 0, 0, 0, 182, 186, 14, 48)
  platterModel.hoop(gold, 0, 6, 0, 181, 3.6)
  platterModel.hoop('#d88749', 0, 7, 0, 174, 2.2)
  const platterMesh = platterModel.mesh()
  platterMesh.rotation.x = Math.PI / 2
  platterMesh.position.z = -12
  platter.add(platterMesh)
  turntable.add(platter)

  const qMat = new MeshLambertMaterial({ map: questionTexture() })
  const starMesh = new Mesh(
    starGeometry(12.5, 6.2, 4),
    new MeshPhongMaterial({ color: gold, emissive: '#8f5900', emissiveIntensity: 0.35, shininess: 48 }),
  )

  const crates = Array.from({ length: 9 }, (_, i) => {
    const cr = createCrate(qMat)
    const cx = (i % 3) * 109 - 109
    const cy = -(Math.floor(i / 3) * 109 - 109)
    cr.root.position.set(cx, cy, 12)
    const meshes = Array.from({ length: 9 }, (__, id) => {
      const mesh = foodModel(id)
      mesh.visible = false
      cr.holder.add(mesh)
      return mesh
    })
    if (i === 0) {
      starMesh.position.set(-33, 33, 18)
      cr.root.add(starMesh)
    }
    turntable.add(cr.root)
    return { ...cr, meshes }
  })
  scene.add(turntable)

  const colOpen = new Color('#fff4cc')
  const colOk = new Color('#bcf587')
  const colBad = new Color('#ff998a')
  const colShut = new Color('#213d66')

  return (c: C, v: BazaarView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time
    // Rotate turntable in sync with pazar.ts screen coordinates (clockwise in canvas = -Z in Three.js)
    turntable.rotation.z = -v.spin

    // Gently pulse overhead lights, halos & swaying Turkish mosaic lanterns
    warm.intensity = (v.rotating ? 1.35 : 0.95) + Math.sin(t * 5) * 0.08
    env.bulbs.forEach((b, i) => {
      const s = 1 + Math.sin(t * 4.5 + i * 1.1) * 0.1
      b.scale.setScalar(s)
      env.halos[i].scale.setScalar(s * (v.rotating ? 1.38 : 1.15))
    })
    env.lanterns.forEach((l, i) => {
      l.rotation.z = Math.sin(t * 2.4 + i * 2.2) * 0.09
    })

    // Update top 3D order food previews (perspective-compensated so they align 1:1 with logical coords)
    const pScale = 1 - 16 / focal
    orderSlots.forEach(({ slot, meshes }, j) => {
      const active = j < v.order.length
      slot.visible = active
      if (!active) return
      const sx = v.hard ? 129 + j * 82 : 160 + j * 99
      slot.position.set((sx - W / 2) * pScale, (H / 2 - 138) * pScale, 16)
      slot.scale.setScalar(0.84 * pScale)
      const foodId = v.order[j]
      meshes.forEach((mesh, id) => {
        mesh.visible = id === foodId
        if (mesh.visible) {
          mesh.rotation.y = -0.22 + Math.sin(t * 2.6 + j) * 0.22
          mesh.position.y = Math.sin(t * 3.8 + j * 1.4) * 1.8
        }
      })
    })

    // Update 9 crates on turntable
    for (let i = 0; i < 9; i++) {
      const cr = crates[i]
      const ok = v.picked.includes(i)
      const isBad = v.bad === i
      const open = v.show || ok || isBad
      const targetFlip = open ? 1 : 0
      cr.flip = still ? targetFlip : clamp(cr.flip + (targetFlip - cr.flip) * 0.28, 0, 1)

      cr.cushionMat.color.copy(ok ? colOk : isBad ? colBad : open ? colOpen : colShut)

      // True 3D hinged shutter lid flip
      const shut = 1 - cr.flip
      cr.lid.visible = shut > 0.04
      cr.lid.rotation.x = -(1 - shut) * (Math.PI * 0.55)
      cr.lid.rotation.y = (1 - shut) * 0.24
      cr.lid.scale.set(1, Math.max(0.05, shut), 1)
      cr.lid.position.set(0, (1 - shut) * 32, 11 + (1 - shut) * 18)

      // Keep foods upright as the turntable spins
      cr.holder.rotation.z = v.spin
      const showFood = cr.flip > 0.15
      cr.holder.visible = cr.foodShadow.visible = showFood
      if (showFood) {
        const popScale = (0.72 + 0.42 * cr.flip) * (ok ? 1.1 + Math.sin(t * 10) * 0.05 : 1)
        cr.holder.scale.setScalar(popScale)
        cr.holder.position.z = 16 + (ok ? 4 + Math.abs(Math.sin(t * 7)) * 4 : 0)
        const foodId = v.map[i]
        cr.meshes.forEach((mesh, id) => {
          mesh.visible = id === foodId
          if (mesh.visible) {
            mesh.rotation.y = -0.24 + Math.sin(t * 2.8 + i * 0.7) * 0.24
            mesh.rotation.z = isBad ? Math.sin(t * 38) * 0.22 : 0
            mesh.position.y = Math.sin(t * 3.4 + i) * 2
          }
        })
      }
    }

    starMesh.rotation.z = v.spin + Math.sin(t * 4) * 0.15
    starMesh.scale.setScalar(v.rotating ? 1.24 + Math.sin(t * 16) * 0.1 : 1)

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createBazaar> | undefined
export function drawBazaar(c: C, view: BazaarView) {
  draw ??= createBazaar()
  draw(c, view)
}
