import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'
import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  SphereGeometry,
  Vector3,
} from 'three'
import { W, H, clamp, colors, dist } from '../engine.ts'
import { arc, gold, ink, pointer, poly, type C } from '../art.ts'
import { harbour, raft } from './harbour.ts'
import { athlete, leaderCrown } from './athlete.ts'

type Player = {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  air: number
  dash: number
  stun: number
  next: number
  cool: number
  aimX: number
  aimY: number
}
type Wave = { x: number; y: number; r: number }
const half = W / 2,
  center = 337
const up = new Vector3()
const stage = new Group()
const camera = new PerspectiveCamera(38.8, W / H, 10, 2200)
function screen(x: number, y: number, z: number) {
  const p = stage.localToWorld(up.set(x, y, z)).project(camera)
  return { x: half * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function circle(color: string, r: number, width: number) {
  const ring = new Mesh(new RingGeometry(r - width, r, 80), new MeshBasicMaterial({ color }))
  ring.rotation.x = -Math.PI / 2
  return ring
}

function createArena() {
  const scene = daylight(),
    sea = harbour(),
    deck = raft()
  scene.background = skyTexture([
    [0, '#1fa8ee'],
    [0.52, '#6be0ff'],
    [1, '#dff9ff'],
  ])
  scene.add(stage, sea.group)
  stage.add(deck)
  const dangerMat = new MeshBasicMaterial({ color: '#ff3b28', transparent: true, opacity: 0 })
  const dangerRing = new Mesh(new RingGeometry(151, 162, 72), dangerMat)
  dangerRing.rotation.x = -Math.PI / 2
  dangerRing.position.y = 1.6
  stage.add(dangerRing)
  const mat = shadow()
  const dropGeo = new SphereGeometry(4.5, 8, 6)
  const dropMat = new MeshBasicMaterial({ color: '#ebffff' })
  const cast = colors.map((col, i) => {
    const actor = athlete(i)
    const shade = new Mesh(new PlaneGeometry(66, 54), mat)
    shade.rotation.x = -Math.PI / 2
    const foot = circle(col, 22, 2.6)
    const splash = circle('#e8ffff', 34, 6)
    splash.visible = false
    const drops = Array.from({ length: 6 }, () => {
      const d = new Mesh(dropGeo, dropMat)
      d.visible = false
      stage.add(d)
      return d
    })
    const aura = circle(gold, 34, 4.5)
    aura.visible = false
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    stage.add(actor.body, shade, foot, splash, aura)
    return { ...actor, shade, foot, splash, drops, aura, crown }
  })
  const mine = circle(ink, 27, 5)
  const meter = circle(gold, 25.6, 2.6)
  stage.add(mine, meter)
  const ripples = colors.map(() => {
    const wave = circle('#e1ffff', 1, 0.035)
    stage.add(wave)
    return wave
  })
  function draw(
    c: C,
    ps: Player[],
    waves: Wave[],
    t: number,
    r: number,
    tx: number,
    ty: number,
    leader: number,
    me: number,
  ) {
    const still = reduced.matches
    const time = still ? 0 : t
    const zoom = still ? 0 : Math.max(0, 1 - t / 0.8) ** 3
    camera.position.set(0, 738 - zoom * 48, 576 + zoom * 117)
    camera.lookAt(0, 0, -8)
    sea.update(time, r)
    stage.rotation.set(0.112 * ty, 0, -0.112 * tx)
    stage.position.y = 1.6 * Math.sin(time * 2)
    deck.scale.set(r / 164, 1, r / 164)
    dangerRing.scale.setScalar(r / 164)
    dangerMat.opacity = t > 6 ? 0.28 + Math.abs(Math.sin(time * 9)) * 0.42 : 0
    for (const [i, wave] of ripples.entries()) {
      const w = waves[i]
      wave.visible = !!w
      if (!w) continue
      wave.position.set(w.x - half, 3, w.y - center)
      wave.scale.setScalar(w.r)
    }
    for (const p of ps) {
      const { body, pose, foot, shade, splash, drops, aura, crown } = cast[p.id]
      const speed = clamp(dist(p.vx, p.vy) / 110, 0, 1),
        lean = clamp(p.vx / 120, -1, 1)
      const charge = p.id !== me && !p.air ? clamp(1 - (p.next - t) / 0.32, 0, 1) : 0
      const dash = clamp(p.dash / 0.19, 0, 1)
      const stun = clamp(p.stun / 0.34, 0, 1)
      const dive = clamp((1.65 - p.air) / 0.38, 0, 1),
        back = clamp(1 - p.air / 0.39, 0, 1)
      const travel = p.air ? 1 + 0.14 * dive - 0.87 * back : 1
      const x = (p.x - half) * travel,
        z = (p.y - center) * travel
      const jump = p.air ? Math.sin(Math.PI * (dive + back) * 0.5) : 0
      const lift = p.air
        ? -44 * (dive - back) + 27 * Math.sin(Math.PI * dive) + 62 * Math.sin(Math.PI * back)
        : 0
      body.position.set(x, lift, z)
      pose(time, p.air ? 0 : speed, lean, charge, dash, stun, jump)
      crown.visible = p.id === leader && !p.air
      if (crown.visible) {
        crown.rotation.y = time * 2.5
        crown.position.y = 67 + Math.sin(time * 6) * 2
      }
      if (p.air) body.rotation.z += Math.sin(dive * Math.PI) * 1.8
      shade.position.set(x + 4, 0.4, z - 4)
      shade.visible = !p.air
      foot.visible = !p.air && p.id !== me
      foot.position.set(x, 1, z)
      aura.visible = !p.air && (dash > 0.05 || charge > 0.2)
      if (aura.visible) {
        aura.position.set(x, 1.4, z)
        aura.scale.setScalar(dash > 0 ? 1.15 + (1 - dash) * 0.45 : 0.85 + charge * 0.25)
      }
      splash.visible = p.air > 0.82 && p.air < 1.38
      if (splash.visible) {
        const sp = 1 - (p.air - 0.82) / 0.56
        splash.position.set(x, -16, z)
        splash.scale.setScalar(0.5 + sp * 1.45)
        drops.forEach((d, di) => {
          d.visible = true
          const ang = (di * Math.PI * 2) / 6 + p.id
          const rad = 10 + sp * 34
          d.position.set(x + Math.cos(ang) * rad, -14 + Math.sin(sp * Math.PI) * 42, z + Math.sin(ang) * rad)
          d.scale.setScalar(Math.max(0.05, 1 - sp * 0.75))
        })
      } else {
        for (const d of drops) d.visible = false
      }
      if (p.id === me) {
        mine.visible = meter.visible = !p.air
        mine.position.set(x, 1, z)
        meter.position.set(x, 1.1, z)
        meter.rotation.z = Math.PI / 2
        meter.geometry.setDrawRange(0, Math.floor(80 * clamp(1 - p.cool / 1.04, 0, 1)) * 6)
      }
    }
    render(c, scene, camera)
    for (const p of ps) {
      const { position: b } = cast[p.id].body
      if (p.id === me) {
        const tip = screen(b.x, b.y + 43, b.z)
        pointer(c, clamp(tip.x, 20, W - 20), Math.max(105, tip.y - 31 - Math.sin(time * 6) * 2))
      } else if (!p.air && p.next - t < 0.32) {
        const n = dist(p.aimX, p.aimY) || 1
        const start = screen(b.x, 3, b.z),
          end = screen(b.x + (p.aimX * 76) / n, 3, b.z + (p.aimY * 76) / n)
        c.save()
        c.translate(start.x, start.y)
        c.rotate(Math.atan2(end.y - start.y, end.x - start.x))
        const d = dist(end.x - start.x, end.y - start.y)
        poly(
          c,
          [24, -4, d - 15, -4, d - 15, -10, d, 0, d - 15, 10, d - 15, 4, 24, 4],
          '#ff3426',
          2,
          '#fff9d9',
        )
        c.restore()
      }
      if (p.air > 0.85 && p.air < 1.42) {
        const pos = screen(b.x, -14, b.z)
        arc(c, pos.x, pos.y, 18 + 20 * (1.42 - p.air), 0.2, 2.94, '#e1ffff', 2.7)
      }
    }
  }
  return { draw }
}

let arena: ReturnType<typeof createArena> | undefined
export function drawArena(
  c: C,
  ps: Player[],
  waves: Wave[],
  t: number,
  r: number,
  tx: number,
  ty: number,
  leader: number,
  me: number,
) {
  arena ??= createArena()
  arena.draw(c, ps, waves, t, r, tx, ty, leader, me)
}
export function impact(x: number, y: number, h = 20) {
  return screen(x - half, h, y - center)
}
