import {
  CylinderGeometry,
  Quaternion,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  SphereGeometry,
  Vector3,
} from 'three'
import { W, H, colors, random } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const white = '#fffef3',
  dark = '#132348',
  yellow = '#ffbd16'
const focal = 620,
  pitch = 0.39
function field() {
  const m = new Model()
  for (let j = 0; j < 18; j++) {
    m.box(j % 2 ? '#32bd65' : '#24ad57', 0, -3, j * 48 - 174, 1400, 6, 48)
  }
  m.box(white, 0, 0.2, 0, 914, 0.5, 4)
  for (const side of [-1, 1]) {
    m.box(white, side * 183, 0.2, 78, 4, 0.5, 156)
    m.drum(white, side * 162, 60, 0, 4.3, 4.3, 120)
    m.drum('#d1e7f5', side * 162, 62, -54, 3, 3, 124)
    m.box(white, side * 162, 119, -27, 5, 5, 54)
    for (let j = 0; j < 6; j++) m.box('#d1e7f5', side * 162, 60, -j * 10, 1, 120, 1)
  }
  m.box(white, 0, 0.2, 156, 370, 0.5, 4)
  m.hoop(white, 0, 0, 396, 51, 1.1)
  const turf = random(216)
  for (let i = 0; i < 460; i++) {
    m.box(i % 2 ? '#62cc65' : '#1a975a', turf() * 420 - 210, 0.04, turf() * 430, 1.8 + turf() * 4, 0.08, 1.45)
  }
  m.box(dark, 0, 60, -62, 341, 129, 4)
  for (let i = -10; i <= 10; i++) {
    m.box('#739dbd', i * 16, 60, -54, 1.4, 120, 1)
    m.box('#bbcadd', i * 16, 119, -26, 1, 1, 54)
  }
  for (let i = 0; i < 9; i++) {
    m.box('#89b2c4', 0, 15 * i, -54, 325, 1.2, 1.2)
    for (const side of [-1, 1]) m.box('#bbddea', side * 162, 15 * i, -27, 1, 1, 54)
  }
  m.drum(white, 0, 120, 0, 4.5, 4.5, 332, 16, Math.PI / 2)
  m.box('#165291', 0, 15, -154, 820, 30, 8)
  m.box(yellow, 0, 30, -154, 820, 4, 8)
  const pitchMesh = m.mesh()

  const cm = new Model()
  const rng = random(817)
  const crowd = ['#ff5141', '#ffdf4f', '#1265cb', white, '#2ba6ea', '#ff904a']
  for (let row = 0; row < 7; row++) {
    const y = 31 + row * 17,
      z = -189 - row * 22
    cm.box(dark, 0, y - 14, z, 860, 28, 32)
    cm.box('#255783', 0, y + 2, z, 860, 3, 32)
    for (let i = 0; i < 38; i++) {
      const x = (i - 19) * 19 + (row % 2) * 8
      cm.drum(crowd[Math.floor(rng() * crowd.length)], x, y + 5, z, 6, 9, 12, 8)
      const head = y + 14 + rng() * 4
      cm.drum(rng() < 0.4 ? '#b55839' : '#ffbd80', x, head, z, 6, 6.8, 10, 8)
      cm.drum(rng() < 0.65 ? dark : yellow, x, head + 6, z, 4, 7.5, 5, 8)
      for (const d of [-1, 1]) cm.box(dark, x + d * 2.6, head, z + 6, 1.4, 2.7, 1.5)
    }
  }
  const standsMesh = cm.mesh()

  const lm = new Model()
  // Colorful Istanbul neighborhood apartments peeking above the stadium stands
  const aptColors = ['#ffcf75', '#ff926b', '#7fdcd2', '#ffe9aa']
  for (let i = -5; i <= 5; i++) {
    const ax = i * 82
    const ah = 74 + ((Math.abs(i * 37) % 3) * 26)
    lm.box(aptColors[Math.abs(i) % 4], ax, 148 + ah / 2, -418, 66, ah, 42)
    lm.box('#dd482c', ax, 151 + ah, -418, 72, 10, 46)
    for (let wy = 166; wy < 142 + ah; wy += 24) {
      for (const dx of [-16, 16]) lm.box(dark, ax + dx, wy, -396, 12, 14, 2)
    }
  }
  for (const d of [-1, 1]) {
    lm.box(dark, d * 186, 163, -350, 9, 106, 10)
    lm.box(dark, d * 186, 214, -350, 83, 34, 8)
    for (let j = -2; j <= 2; j++)
      for (const a of [-7, 7]) {
        lm.box(white, d * 186 + j * 15, 214 + a, -344, 11, 10, 6)
      }
  }
  // Festive championship pennants strung between the two stadium floodlights!
  lm.stroke(white, 2, [-186, 212, -348], [-90, 192, -348], [0, 184, -348], [90, 192, -348], [186, 212, -348])
  const penCols = ['#ff4035', yellow, '#28d2f5', '#52e066', white]
  for (let i = -5; i <= 5; i++) {
    const px = i * 30
    const py = 184 + (px * px) / 1280
    lm.box(penCols[Math.abs(i) % penCols.length], px, py - 9, -347, 14, 14, 2, Math.PI / 4)
  }
  const lightsMesh = lm.mesh()

  // Fluttering corner flags on the goal line
  const flags = [-1, 1].map((d) => {
    const fg = new Group()
    fg.position.set(d * 212, 0, 2)
    const fm = new Model()
    fm.drum(white, 0, 24, 0, 1.8, 1.8, 48, 8)
    fm.box('#ff4035', d * 10, 41, 0, 20, 12, 1.6)
    fm.box(yellow, d * 10, 41, 0.4, 8, 12, 1.6)
    fg.add(fm.mesh())
    return { d, fg }
  })

  return { pitchMesh, standsMesh, lightsMesh, flags }
}

function football() {
  const m = new Model()
  m.oval(white, 0, 0, 0, 13, 13, 13)
  // An icosahedron's twelve vertices set the directions of the black panels.
  const points = new IcosahedronGeometry().attributes.position
  const vertices: Vector3[] = []
  for (let i = 0; i < points.count; i++) {
    const v = new Vector3().fromBufferAttribute(points, i)
    if (vertices.some((p) => p.distanceTo(v) < 0.01)) continue
    vertices.push(v)
    const direction = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), v.normalize())
    const cap = new CylinderGeometry(4.8, 5.2, 1.2, 5)
    m.part(cap.translate(0, 12.6, 0).applyQuaternion(direction), dark, 0, 0, 0)
    for (const n of vertices) {
      const d = n.distanceTo(v)
      if (d < 0.1 || d > 1.11) continue
      const mid = n.clone().add(v).normalize().multiplyScalar(13)
      m.stroke(
        dark,
        0.32,
        n.clone().multiplyScalar(13).toArray(),
        mid.toArray(),
        v.clone().multiplyScalar(13).toArray(),
      )
    }
  }
  return m.mesh(0.85)
}

type ShotView = {
  time: number
  keeper: number
  kx: number
  x: number
  y: number
  progress: number
  visible: boolean
  scored: boolean
  save: boolean
}

function createStadium() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1fa6ee'],
    [0.52, '#64dcff'],
    [1, '#dff9ff'],
  ])
  // Set the goal plane to one world unit per logical pixel for exact glove alignment.
  const camera = new PerspectiveCamera((Math.atan(H / 2 / focal) * 360) / Math.PI, W / H, 5, 1800)
  camera.position.set(
    0,
    focal * Math.sin(pitch) - 88 * Math.cos(pitch),
    focal * Math.cos(pitch) + 88 * Math.sin(pitch),
  )
  camera.rotation.x = -pitch
  camera.updateMatrixWorld()
  const mat = shadow()
  const ball = football(),
    keeper = new Group()
  const spot = new Mesh(new PlaneGeometry(44, 38), mat),
    shade = new Mesh(new PlaneGeometry(107, 60), mat)
  spot.rotation.x = shade.rotation.x = -Math.PI / 2
  const players = colors.map((_, id) => {
    const actor = athlete(id, -0.14)
    keeper.add(actor.body)
    return actor
  })
  keeper.scale.setScalar(1.45)
  const { pitchMesh, standsMesh, lightsMesh, flags } = field()
  // 3D stadium confetti cannons that pop behind the goal on GOOOL!
  const confColors = ['#ffdc29', '#ff473d', '#4ce8ff', '#fff9e6', '#72eb46']
  const confettiGeo = new PlaneGeometry(10, 14)
  const confetti = Array.from({ length: 16 }, (_, i) => {
    const cMesh = new Mesh(confettiGeo, new MeshBasicMaterial({ color: confColors[i % confColors.length] }))
    cMesh.visible = false
    scene.add(cMesh)
    return cMesh
  })
  // Luminous 3D ball comet trail spheres
  const trailGeo = new SphereGeometry(8, 8, 6)
  const trailMat = new MeshBasicMaterial({ color: '#ffea66', transparent: true, opacity: 0.45 })
  const trail = Array.from({ length: 4 }, () => {
    const tr = new Mesh(trailGeo, trailMat)
    tr.visible = false
    scene.add(tr)
    return tr
  })
  const trailHistory: Vector3[] = []
  scene.add(pitchMesh, standsMesh, lightsMesh, ball, spot, shade, keeper)
  flags.forEach(({ fg }) => scene.add(fg))
  const baseCamY = focal * Math.sin(pitch) - 88 * Math.cos(pitch)
  const baseCamZ = focal * Math.cos(pitch) + 88 * Math.sin(pitch)
  return (c: C, s: ShotView) => {
    const t = reduced.matches ? 0 : s.time
    // Subtle FIFA/Mario-Strikers penalty zoom-in as the shot flies toward goal
    const zoom = reduced.matches ? 0 : s.progress * 38
    const trackX = reduced.matches ? 0 : (s.x - W / 2) * 0.08 * s.progress
    camera.position.set(trackX, baseCamY - zoom * Math.sin(pitch), baseCamZ - zoom * Math.cos(pitch))
    camera.updateMatrixWorld()
    standsMesh.position.y = s.scored ? Math.abs(Math.sin(t * 16)) * 10 : Math.sin(t * 3.5) * 1.4
    flags.forEach(({ d, fg }) => {
      fg.rotation.y = Math.sin(t * 6.5 + d) * 0.28
    })
    confetti.forEach((cm, i) => {
      const show = !reduced.matches && s.scored && !s.save
      cm.visible = show
      if (!show) return
      const ph = (t * 1.4 + i * 0.19) % 1
      const spread = (i - 7.5) * 24
      cm.position.set(spread * (0.4 + ph * 0.8), 42 + Math.sin(ph * Math.PI) * 155, -72 - (i % 3) * 16)
      cm.rotation.set(t * 6 + i, t * 8 + i * 2, t * 5)
    })
    const reach = s.scored ? (s.save ? 1 : 0) : Math.max(0.27, s.progress)
    const dive = (s.x - s.kx) / 65
    keeper.position.set(s.kx - W / 2, 0, 0)
    shade.position.set(s.kx - W / 2, 1, 0)
    players.forEach(({ body, pose }, i) => {
      body.visible = i === s.keeper
      if (!body.visible) return
      pose(t, 0.17, 0.11 * Math.sin(t * 4), 1 - reach, 0, s.scored && !s.save ? 0.68 : 0, reach * 0.94)
      body.rotation.z -= Math.max(-0.42, Math.min(0.42, dive)) * (s.scored ? 0 : reach)
    })
    ball.visible = spot.visible = s.visible
    // Intersect the screen ray with the ball's height above the grass.
    const height = s.save ? 13 : 13 + 17 * s.progress + 19 * Math.sin(Math.PI * s.progress)
    const depth = (camera.position.y - height) / (Math.sin(pitch) + ((s.y - H / 2) * Math.cos(pitch)) / focal)
    ball.position.set(((s.x - W / 2) * depth) / focal, ((H / 2 - s.y) * depth) / focal, -depth)
    camera.localToWorld(ball.position)
    ball.rotation.set(-s.progress * 14, s.progress * 4.5, s.progress * 5.5)
    spot.position.set(ball.position.x, 1, ball.position.z)
    if (s.progress > 0.04 && !s.scored && s.visible && !reduced.matches) {
      trailHistory.unshift(ball.position.clone())
      if (trailHistory.length > trail.length + 1) trailHistory.pop()
      trail.forEach((tr, i) => {
        const pos = trailHistory[i + 1]
        tr.visible = !!pos
        if (pos) {
          tr.position.copy(pos)
          tr.scale.setScalar(0.85 - i * 0.17)
        }
      })
    } else {
      trailHistory.length = 0
      for (const tr of trail) tr.visible = false
    }
    render(c, scene, camera)
  }
}
let draw: ReturnType<typeof createStadium> | undefined
export function drawStadium(c: C, shot: ShotView) {
  draw ??= createStadium()
  draw(c, shot)
}
