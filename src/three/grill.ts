import {
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  RingGeometry,
  SphereGeometry,
} from 'three'
import { W, H, clamp, random } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, skyTexture } from './stage.ts'

const cream = '#fff7e0',
  ink = '#152442',
  gold = '#ffdc29',
  red = '#ee382b',
  iron = '#2d3748',
  meatRaw = '#b84b2c',
  meatCooked = '#6b2d18'

function createGrillEnv() {
  const group = new Group()
  const m = new Model()
  const rng = random(418)

  // Warm illuminated Istanbul köfteci tiled wall backsplash
  m.box('#3e202b', 0, 12, -210, 620, 420, 30)
  for (let row = 0; row < 5; row++) {
    for (let col = -6; col <= 6; col++) {
      m.box((row + col) % 2 ? '#296b8c' : '#3a8ba8', col * 42, 16 + row * 34, -194, 38, 30, 4)
      m.box('#ffe7a8', col * 42, 16 + row * 34, -191, 10, 10, 2)
    }
  }
  // Glowing hanging copper pans & string bulbs across the shopfront
  for (const px of [-152, 152]) {
    m.drum('#e3972d', px, 102, -182, 22, 22, 4, 16, Math.PI / 2)
    m.box('#8f4522', px, 132, -182, 5, 32, 4)
  }
  for (let i = -4; i <= 4; i++) {
    m.oval('#fff4ad', i * 44, 146 - Math.abs(i) * 2, -150, 6, 6, 6)
  }
  // Striped red-and-cream köfteci awning clearly framed at the top
  for (let i = -5; i <= 5; i++) {
    m.box(i % 2 ? red : cream, i * 44, 174, -135, 44, 34, 48)
    m.oval(i % 2 ? red : cream, i * 44, 156, -110, 22, 11, 10)
  }
  // Wooden service counter
  m.box('#7a3b26', 0, -84, -10, 460, 120, 230)
  m.box('#c7733e', 0, -22, -10, 472, 12, 238)

  // Glowing stainless-steel Turkish mangal (charcoal grill) in the center
  m.box('#8d9eb0', 0, -2, -18, 252, 44, 134)
  m.box('#cfdbe6', 0, 20, -18, 260, 6, 142)
  // Bright glowing hot charcoal embers bed clearly visible between the bars!
  m.box('#5e190c', 0, 19, -18, 234, 4, 118)
  for (let i = 0; i < 42; i++) {
    const cx = (rng() - 0.5) * 212
    const cz = -18 + (rng() - 0.5) * 98
    m.oval(i % 3 === 0 ? '#ff991a' : i % 3 === 1 ? '#ff4414' : '#ffcf24', cx, 21.5, cz, 8 + rng() * 6, 3.2, 7 + rng() * 5)
  }
  // Sizzling iron grill bars
  for (let x = -112; x <= 112; x += 16) {
    m.box(iron, x, 24.5, -18, 3.2, 3, 120)
  }

  // Serving plate stacked on the right side of the counter
  m.drum(cream, 152, -10, 18, 44, 34, 7, 24)
  m.drum('#d9e8f2', 152, -6, 18, 34, 30, 1.5, 24)
  // Onion & parsley garnish bowl on the left
  m.drum('#d44d2c', -154, -4, 16, 28, 20, 18, 18)
  m.oval('#3cb848', -154, 6, 16, 22, 8, 22)
  m.oval('#fff2d4', -148, 11, 20, 8, 4, 8)
  m.oval('#ee382b', -160, 11, 14, 7, 5, 7)

  group.add(m.mesh())
  return group
}

function createKofte() {
  const m = new Model()
  m.oval(meatRaw, 0, 0, 0, 21, 9, 14)
  for (const dx of [-9, 0, 9]) {
    m.box(meatCooked, dx, 8.2, 0, 3, 2, 20)
    m.box(meatCooked, dx, -8.2, 0, 3, 2, 20)
  }
  return m.mesh(0.95)
}

function createSpatula() {
  const g = new Group()
  const m = new Model()
  // Wooden handle + angled gleaming steel flipper blade
  m.drum('#8f4522', 0, 42, 0, 5, 6, 48, 12)
  m.box('#d8e6f2', 0, 6, 0, 6, 36, 3)
  m.box('#eef6fc', 0, -18, 4, 34, 28, 2.5)
  for (const dx of [-9, 0, 9]) m.box(ink, dx, -18, 5.5, 3, 18, 1)
  g.add(m.mesh(0.8))
  return g
}

export type GrillView = {
  time: number
  beatPhase: number
  kind: 'single' | 'double' | 'wait'
  silent: boolean
  flipAnim: number
  plateCount: number
  catSteal: number
  judge: 'none' | 'ok' | 'great' | 'miss'
  judgeAge: number
}

function createGrill() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1e1638'],
    [0.52, '#4a2545'],
    [1, '#b54c38'],
  ])

  const camera = new PerspectiveCamera(44, W / H, 10, 1800)
  camera.position.set(0, 185, 325)
  camera.lookAt(0, 18, -22)

  scene.add(createGrillEnv())

  // Frog Usta chef behind the grill tapping the rhythm!
  const usta = athlete(2, -0.15)
  usta.body.position.set(0, 14, -124)
  usta.body.scale.setScalar(1.25)
  scene.add(usta.body)

  // Chef toque hat on Frog Usta
  const hat = new Model()
  hat.drum(cream, 0, 62, 0, 18, 16, 14, 16)
  hat.oval(cream, -8, 72, 0, 12, 10, 12)
  hat.oval(cream, 8, 72, 0, 12, 10, 12)
  hat.oval(cream, 0, 75, 0, 13, 11, 13)
  usta.body.add(hat.mesh(0.8))

  // Usta's giant gleaming spatula
  const spatula = createSpatula()
  spatula.position.set(52, 68, -68)
  scene.add(spatula)

  // Sneaky Orange Tabby Cat visibly peeking from the front-left counter edge!
  const cat = athlete(0, -0.1)
  cat.body.position.set(-116, -14, 72)
  cat.body.rotation.y = 0.58
  cat.body.scale.setScalar(0.84)
  scene.add(cat.body)

  // Active 3D köftes on the grill + plated stack on the right
  const activeKoftes = [-52, 0, 52].map((x) => {
    const k = createKofte()
    k.position.set(x, 32, -16)
    scene.add(k)
    return { baseX: x, mesh: k }
  })
  const plated = Array.from({ length: 8 }, (_, i) => {
    const k = createKofte()
    k.position.set(152 + ((i % 2) * 14 - 7), 0 + Math.floor(i / 2) * 11, 18 + (i % 3 - 1) * 7)
    k.scale.setScalar(0.74)
    k.visible = false
    scene.add(k)
    return k
  })

  // Sizzling smoke & fiery 3D charcoal spark bursts
  const smokeMat = new MeshBasicMaterial({ color: '#fff3db', transparent: true, opacity: 0.42 })
  const smokes = Array.from({ length: 6 }, () => {
    const s = new Mesh(new SphereGeometry(7, 8, 6), smokeMat)
    scene.add(s)
    return s
  })
  const sparkGeo = new SphereGeometry(2.8, 6, 5)
  const sparkMats = ['#ffdd33', '#ff7b14', '#fff5a6'].map((color) => new MeshBasicMaterial({ color }))
  const sparks = Array.from({ length: 10 }, (_, i) => {
    const mesh = new Mesh(sparkGeo, sparkMats[i % sparkMats.length])
    scene.add(mesh)
    return {
      mesh,
      ang: (i * Math.PI * 2) / 10 + (i % 2) * 0.25,
      dist: 42 + (i % 3) * 28,
      peak: 46 + (i % 4) * 18,
    }
  })

  // Glowing 3D rhythm pulse ring right on the grill center
  const beatRingMat = new MeshPhongMaterial({
    color: gold,
    emissive: '#ff8c00',
    emissiveIntensity: 0.6,
    transparent: true,
    opacity: 0.75,
  })
  const beatRing = new Mesh(new RingGeometry(34, 42, 36), beatRingMat)
  beatRing.rotation.x = -Math.PI / 2
  beatRing.position.set(0, 26.5, -16)
  scene.add(beatRing)

  return (c: C, v: GrillView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    // Frog Usta bobs to the beat (pauses cue motion during silent memory beats!)
    const bob = v.silent ? 0.08 : Math.max(0, Math.sin(v.beatPhase * Math.PI * 2))
    usta.pose(t, bob * 0.4, Math.sin(t * 2) * 0.08, v.silent ? 0.25 : 0, 0, v.judge === 'miss' && v.judgeAge < 0.35 ? 0.6 : 0, bob * 0.35)

    // Spatula strikes down on the beat unless silent
    const strike = v.silent ? 0 : Math.pow(Math.max(0, Math.cos(v.beatPhase * Math.PI * 2)), 4)
    spatula.position.set(54, 72 - strike * 26, -62 + strike * 22)
    spatula.rotation.set(0.35 + strike * 0.65, 0, -0.25 - strike * 0.25)

    // Beat target ring contracts toward center on each beat
    const ringScale = clamp(1.35 - v.beatPhase * 0.5, 0.75, 1.35)
    beatRing.scale.setScalar(ringScale)
    beatRingMat.color.set(v.kind === 'double' ? '#58f0ff' : v.silent ? '#ff725c' : gold)

    // Active köftes sizzle & launch into a 360° flip when tapped!
    activeKoftes.forEach(({ baseX, mesh }, i) => {
      const flip = v.flipAnim
      const arc = Math.sin(flip * Math.PI)
      mesh.position.set(
        baseX + (v.kind === 'double' && flip > 0 ? flip * 34 : 0),
        32 + arc * (58 + (i === 1 ? 14 : 0)) + Math.sin(t * 22 + i * 2) * 0.8,
        -16,
      )
      mesh.rotation.set(flip * Math.PI * 2, t * 0.6 + i, arc * 0.25 * (i - 1))
    })

    // Show stacked plated köftes on right plate
    plated.forEach((k, i) => {
      k.visible = i < v.plateCount
    })

    // Sneaky Cat peeks playfully, then lunges across counter when player misses a beat!
    const lunge = Math.sin(clamp(v.catSteal, 0, 1) * Math.PI)
    cat.body.position.set(-116 + lunge * 94, -14 + Math.sin(t * 3.2) * 3 + lunge * 36, 72 - lunge * 62)
    cat.pose(t, lunge > 0.05 ? 0.9 : 0.15, 0.3, 0, lunge, 0, lunge * 0.8)

    // Rising sizzle smoke & glowing 3D charcoal sparks bursting on each flip!
    smokes.forEach((s, i) => {
      const ph = (t * 0.75 + i / 6) % 1
      s.visible = !still
      s.position.set(-68 + (i % 3) * 68 + Math.sin(t * 3 + i) * 10, 32 + ph * 64, -18 + Math.cos(t * 2 + i) * 8)
      s.scale.setScalar(Math.max(0.01, Math.sin(ph * Math.PI) * (0.6 + ph * 0.9)))
    })
    sparks.forEach((sp, i) => {
      if (still) {
        sp.mesh.visible = false
        return
      }
      if (v.flipAnim > 0.02) {
        const f = v.flipAnim
        sp.mesh.visible = true
        sp.mesh.position.set(
          Math.cos(sp.ang) * sp.dist * f,
          28 + Math.sin(f * Math.PI) * sp.peak,
          -16 + Math.sin(sp.ang) * sp.dist * 0.45 * f,
        )
        sp.mesh.scale.setScalar(Math.max(0.05, 1.25 - f * 0.95))
      } else {
        const ph = (t * 1.1 + i * 0.13) % 1
        sp.mesh.visible = true
        sp.mesh.position.set(
          -88 + ((i * 39) % 176) + Math.sin(t * 4 + i) * 6,
          24 + ph * 34,
          -44 + ((i * 29) % 58),
        )
        sp.mesh.scale.setScalar(Math.max(0.05, Math.sin(ph * Math.PI) * 0.65))
      }
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createGrill> | undefined
export function drawGrill(c: C, v: GrillView) {
  draw ??= createGrill()
  draw(c, v)
}
