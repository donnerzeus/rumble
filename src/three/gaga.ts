import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
} from 'three'
import { W, H, clamp, colors } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const cream = '#fff7df',
  ink = '#152442',
  gold = '#ffcf24',
  red = '#ee382b',
  wood = '#c98042',
  simitCol = '#d98a2b'

function ferryDeck() {
  const m = new Model()
  // Warm wooden Turkish vapur deck planks
  m.box('#7a3f22', 0, -14, 0, 340, 24, 380)
  m.box(wood, 0, -1, 0, 330, 4, 370)
  for (let x = -140; x <= 140; x += 28) m.box('#9e5928', x, 1.3, 0, 2, 1, 366)
  // Cream-and-orange ferry gunwale railings on left, right, and bow
  for (const s of [-1, 1]) {
    m.box(cream, s * 168, 18, 0, 12, 34, 376)
    m.box('#f29c2b', s * 168, 36, 0, 16, 6, 380)
    // Red-and-white lifebuoy mounted on each side railing
    m.hoop(red, s * 176, 18, -40, 16, 4.5)
    m.hoop(cream, s * 176, 18, 60, 16, 4.5)
  }
  // Curved ferry bow rim
  m.box(cream, 0, 18, -190, 346, 34, 14)
  m.box('#f29c2b', 0, 36, -190, 352, 6, 18)
  // Classic Istanbul Şehir Hatları yellow-and-black vapur smokestack on the rear-left bow corner
  m.drum('#f5be18', -132, 46, -214, 19, 21, 56, 16)
  m.drum(ink, -132, 74, -214, 20, 19, 14, 16)
  m.hoop('#fff4b8', -132, 62, -214, 20, 2.2)
  return m.mesh()
}

function captainGagaModel() {
  const root = new Group()
  const m = new Model()
  // Chunky giant white seagull captain torso & navy naval coat
  m.oval('#19386b', 0, 26, 0, 34, 32, 28)
  m.box(cream, 0, 26, 25, 18, 36, 6)
  for (const s of [-1, 1]) {
    // Golden naval epaulets
    m.box(gold, s * 32, 44, 0, 14, 7, 16)
    m.oval(gold, s * 10, 32, 27, 3.2, 3.2, 2)
    m.oval(gold, s * 10, 18, 27, 3.2, 3.2, 2)
    // Giant orange webbed feet
    m.oval('#ff9a14', s * 16, -2, 8, 13, 6, 18)
  }
  // Oversized pompous seagull head
  m.oval(cream, 0, 74, 4, 32, 28, 28)
  // Long neck cylinder (where simit rings land!)
  m.drum(cream, 0, 52, 2, 16, 18, 18, 16)
  // Fierce comic eyes & eyebrows
  for (const s of [-1, 1]) {
    m.oval(ink, s * 13, 79, 28, 5.2, 7.2, 3)
    m.oval('#ffffff', s * 13 - 1.5, 82, 30.8, 1.9, 2.2, 1)
    m.box(ink, s * 14, 88, 27, 13, 3.5, 3, s * 0.28)
    m.oval('#ff9199', s * 22, 70, 23, 5, 3, 2)
  }
  // Huge golden seagull beak
  m.oval('#ffb512', 0, 69, 34, 15, 7.5, 17)
  m.oval('#e67b08', 0, 62, 30, 12, 5.5, 13)
  m.oval('#ffb512', 0, 66, 48, 7.5, 6.5, 7)
  // Navy & Gold Captain's Hat!
  m.drum('#142a52', 0, 102, 4, 34, 26, 14, 20)
  m.drum(cream, 0, 109, 4, 37, 34, 8, 20)
  m.hoop(gold, 0, 96, 4, 27, 2.6)
  m.box(ink, 0, 94, 26, 36, 4, 18) // visor brim
  m.oval(gold, 0, 106, 36, 7, 7, 3) // golden anchor badge
  root.add(m.mesh(1.3))

  // Animated giant wings
  const wings = [-1, 1].map((s) => {
    const wm = new Model()
    wm.oval(cream, s * 26, 0, -4, 30, 12, 18, s * 0.2)
    wm.oval('#b7d5ed', s * 46, -4, -6, 18, 9, 14, s * 0.35)
    const wing = wm.mesh(1.0)
    wing.position.set(s * 28, 38, -2)
    root.add(wing)
    return { s, wing }
  })

  // Ring-toss simits stacked right around Captain Gaga's neck!
  const neckRings = Array.from({ length: 6 }, (_, i) => {
    const rm = new Model()
    rm.hoop(simitCol, 0, 0, 0, 22, 5.2)
    rm.hoop('#fff0ba', 0, 2.8, 0, 22, 1.4)
    const ring = rm.mesh(0.75)
    ring.position.set(0, 44 + i * 4.2, 2)
    ring.visible = false
    root.add(ring)
    return ring
  })

  return { root, wings, neckRings }
}

function simitModel() {
  const m = new Model()
  m.hoop(simitCol, 0, 0, 0, 15, 4.4)
  m.hoop('#ffe8a6', 0, 2.4, 0, 15, 1.3)
  return m.mesh(0.75)
}

function slideCrateModel() {
  const m = new Model()
  m.box('#a8582a', 0, 16, 0, 40, 32, 40)
  m.box('#e39b56', 0, 33.5, 0, 42, 3.5, 42)
  m.box(gold, 0, 16, 21.2, 32, 6, 2)
  return m.mesh(0.8)
}

export type BossPlayer = { id: number; x: number; y: number; vx: number; vy: number; stun: number; simits: number }
export type BossCrate = { x: number; y: number }
export type BossSimit = { x: number; y: number; active: boolean }
export type BossToss = { x: number; y: number; progress: number; hit: boolean }

export type GagaView = {
  time: number
  phase: 1 | 2 | 3
  tiltX: number
  players: BossPlayer[]
  crates: BossCrate[]
  simits: BossSimit[]
  gagaX: number
  gagaY: number
  gagaDive: number
  neckCount: number
  toss: BossToss | null
}

const deckGroup = new Group()
const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 468, 472)
camera.lookAt(0, 14, -36)
camera.updateMatrixWorld()

const proj = new Vector3()
export function projectGaga(x: number, y: number, h = 20) {
  const p = deckGroup.localToWorld(proj.set(x - 195, h, y - 355)).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function createGaga() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1692e8'],
    [0.52, '#5ed8ff'],
    [1, '#dff9ff'],
  ])

  // Animated sparkling Bosphorus GLSL shader sea around the rocking ferry
  const seaMat = new ShaderMaterial({
    uniforms: { time: { value: 0 } },
    vertexShader: `varying vec2 uvPos;
      void main() {
        uvPos = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `uniform float time;
      varying vec2 uvPos;
      void main() {
        vec2 p = uvPos * 32.0;
        float w1 = sin(p.x * 1.3 + time * 1.9 + sin(p.y * 0.9 - time * 1.1));
        float w2 = cos(p.y * 1.7 - time * 2.2 + cos(p.x * 1.1));
        float crest = smoothstep(0.62, 0.94, (w1 + w2) * 0.5);
        float glint = smoothstep(0.92, 0.99, sin(p.x * 3.1 - time * 3.4) * cos(p.y * 2.8 + time * 2.6));
        vec3 deep = vec3(0.05, 0.48, 0.78);
        vec3 shallow = vec3(0.14, 0.76, 0.92);
        vec3 col = mix(deep, shallow, smoothstep(0.15, 0.85, uvPos.y) * 0.7 + crest * 0.35);
        col += vec3(0.88, 0.97, 1.0) * (crest * 0.22 + glint * 0.45);
        gl_FragColor = vec4(col, 1.0);
      }`,
  })
  const sea = new Mesh(new PlaneGeometry(2400, 2400), seaMat)
  sea.rotation.x = -Math.PI / 2
  sea.position.y = -32
  scene.add(sea, deckGroup)

  deckGroup.add(ferryDeck())

  // Rising white steam puffs from the yellow vapur smokestack
  const steamMat = new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.62 })
  const steams = Array.from({ length: 4 }, () => {
    const puff = new Mesh(new SphereGeometry(11, 10, 8), steamMat)
    deckGroup.add(puff)
    return puff
  })

  const boss = captainGagaModel()
  deckGroup.add(boss.root)

  // Glowing dive target warning ring on the deck during Phase 2
  const targetMat = new MeshBasicMaterial({ color: red, transparent: true, opacity: 0.72 })
  const targetRing = new Mesh(new RingGeometry(34, 44, 36), targetMat)
  targetRing.rotation.x = -Math.PI / 2
  targetRing.position.y = 3
  targetRing.visible = false
  deckGroup.add(targetRing)

  const shadowMat = shadow()
  const cast = colors.map((col, id) => {
    const actor = athlete(id, -0.45)
    actor.body.scale.setScalar(0.86)
    const shade = new Mesh(new PlaneGeometry(50, 42), shadowMat)
    shade.rotation.x = -Math.PI / 2
    shade.position.y = 1.6
    const ring = new Mesh(new RingGeometry(19, 24, 28), new MeshBasicMaterial({ color: id ? col : gold }))
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 2
    deckGroup.add(actor.body, shade, ring)
    return { ...actor, shade, ring }
  })

  const crateMeshes = Array.from({ length: 4 }, () => {
    const cm = slideCrateModel()
    cm.visible = false
    deckGroup.add(cm)
    return cm
  })

  const simitMeshes = Array.from({ length: 8 }, () => {
    const sm = simitModel()
    sm.visible = false
    deckGroup.add(sm)
    return sm
  })

  const flyingSimit = simitModel()
  flyingSimit.visible = false
  deckGroup.add(flyingSimit)

  return (c: C, v: GagaView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time
    seaMat.uniforms.time.value = t

    // Ferry rocks & tilts dramatically!
    deckGroup.rotation.z = -v.tiltX * 0.16
    deckGroup.position.y = Math.sin(t * 2.4) * 3.5

    // Rising vapur smokestack steam puffs
    steams.forEach((puff, i) => {
      const ph = (t * 0.55 + i / steams.length) % 1
      puff.visible = !still
      puff.position.set(-132 - ph * 38, 86 + ph * 64, -214 - ph * 22)
      puff.scale.setScalar(Math.max(0.01, Math.sin(ph * Math.PI) * (0.7 + ph * 0.9)))
    })

    // Camera leans in cleanly for Phase 3 Ring-Toss so both Giant Gaga & Cat are 100% framed!
    const p3 = v.phase === 3 ? 1 : 0
    const targetY = p3 ? 228 : 468
    const targetZ = p3 ? 428 : 472
    camera.position.y += (targetY - camera.position.y) * (still ? 1 : 0.14)
    camera.position.z += (targetZ - camera.position.z) * (still ? 1 : 0.14)
    camera.lookAt(0, p3 ? 52 : 14, p3 ? -115 : -36)
    camera.updateMatrixWorld()

    // Captain Gaga animation across the 3 phases (framed cleanly below the top HUD!)
    const gx = v.gagaX - 195
    const gz = v.gagaY - 355
    const hoverY = v.phase === 1 ? 42 + Math.sin(t * 4) * 10 : v.phase === 2 ? 78 - v.gagaDive * 70 : 6 + Math.abs(Math.sin(t * 5)) * 7
    boss.root.position.set(gx, hoverY, gz)
    boss.root.scale.setScalar(v.phase === 3 ? 1.12 : 0.96)
    boss.root.rotation.y = Math.sin(t * 2.4) * 0.25
    boss.wings.forEach(({ s, wing }) => {
      wing.rotation.z = s * (v.phase === 3 ? Math.sin(t * 6) * 0.22 : Math.sin(t * 10) * 0.55)
    })
    boss.neckRings.forEach((r, i) => {
      r.visible = i < v.neckCount
    })

    // Phase 2 dive target telegraph ring
    targetRing.visible = v.phase === 2
    if (targetRing.visible) {
      targetRing.position.set(gx, 3, gz)
      targetRing.scale.setScalar(0.85 + Math.sin(t * 14) * 0.18)
    }

    // Sliding crates (Phase 1)
    crateMeshes.forEach((cm, i) => {
      const cr = v.crates[i]
      cm.visible = v.phase === 1 && !!cr
      if (cm.visible && cr) cm.position.set(cr.x - 195, 1, cr.y - 355)
    })

    // Collectible golden simits on deck (Phases 1 & 2)
    simitMeshes.forEach((sm, i) => {
      const si = v.simits[i]
      sm.visible = v.phase < 3 && !!si && si.active
      if (sm.visible && si) {
        sm.position.set(si.x - 195, 12 + Math.sin(t * 5 + i) * 3, si.y - 355)
        sm.rotation.set(0.35, t * 2.4 + i, 0)
      }
    })

    // Flying ring-toss simit in Phase 3
    flyingSimit.visible = !!v.toss
    if (v.toss) {
      const f = v.toss.progress
      const fx = v.toss.x - 195
      const fz = 110 + (-265) * f
      const fy = 26 + 96 * Math.sin(f * Math.PI) + 46 * f
      flyingSimit.position.set(fx, fy, fz)
      flyingSimit.rotation.set(f * 3, t * 14, 0)
      flyingSimit.scale.setScalar(1.35)
    }

    // 4 Racers on deck
    for (const p of v.players) {
      const a = cast[p.id]
      const show = v.phase < 3 || p.id === 0
      a.body.visible = a.shade.visible = a.ring.visible = show
      if (!show) continue
      const x = p.x - 195,
        z = p.y - 355
      const spd = clamp(Math.hypot(p.vx, p.vy) / 110, 0, 1)
      a.body.position.set(x, 2, z)
      a.pose(t, spd, clamp(p.vx / 120, -1, 1), 0, 0, clamp(p.stun, 0, 1), 0)
      a.shade.position.set(x + 3, 1.6, z - 3)
      a.ring.position.set(x, 2, z)
    }

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createGaga> | undefined
export function drawGaga(c: C, v: GagaView) {
  draw ??= createGaga()
  draw(c, v)
}
