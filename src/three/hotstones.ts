import {
  CanvasTexture,
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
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

const gold = '#ffdc29',
  cream = '#fff7e0'

function iznikTileTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const c = canvas.getContext('2d')!
  c.fillStyle = '#ffffff'
  c.fillRect(0, 0, 128, 128)
  c.strokeStyle = '#183d6e'
  c.lineWidth = 8
  c.strokeRect(8, 8, 112, 112)
  c.strokeStyle = '#33a3d1'
  c.lineWidth = 4
  c.strokeRect(18, 18, 92, 92)
  // Classic 8-point Ottoman İznik ceramic star motif
  c.translate(64, 64)
  c.fillStyle = '#1e66a8'
  for (let i = 0; i < 8; i++) {
    c.rotate(Math.PI / 4)
    c.beginPath()
    c.moveTo(0, -34)
    c.quadraticCurveTo(10, -16, 0, -6)
    c.quadraticCurveTo(-10, -16, 0, -34)
    c.fill()
  }
  c.beginPath()
  c.arc(0, 0, 11, 0, Math.PI * 2)
  c.fillStyle = '#f5a81c'
  c.fill()
  c.strokeStyle = '#183d6e'
  c.lineWidth = 3
  c.stroke()
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  return tex
}

export type HotTile = { heat: number; gone: number }
export type HotPlayer = { id: number; x: number; y: number; vx: number; vy: number; hop: number; air: number; stun: number }

export type HotStonesView = {
  time: number
  tiles: HotTile[]
  players: HotPlayer[]
  beamAngle: number
  leader: number
  me: number
}

const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 540, 485)
camera.lookAt(0, -8, -8)
camera.updateMatrixWorld()

const proj = new Vector3()
export function projectHotStones(x: number, y: number, h = 20) {
  const p = proj.set(x - 195, h, y - 340).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function createHotStones() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1298e8'],
    [0.52, '#55d8ff'],
    [1, '#dff9ff'],
  ])

  // Shimmering turquoise Turkish bath / Bosphorus pool below the tiles
  const pool = new Mesh(new PlaneGeometry(2200, 2200), new MeshBasicMaterial({ color: '#14a2de' }))
  pool.rotation.x = -Math.PI / 2
  pool.position.y = -48
  scene.add(pool)

  // Decorative arched Ottoman marble pool rim framing the 4x4 courtyard
  const rim = new Model()
  for (const s of [-1, 1]) {
    rim.box(cream, s * 172, -16, 0, 26, 56, 376)
    rim.box(gold, s * 172, 13, 0, 28, 4, 378)
    rim.box(cream, 0, -16, s * 174, 370, 56, 26)
    rim.box(gold, 0, 13, s * 174, 372, 4, 28)
    // Corner golden lanterns
    for (const sz of [-1, 1]) {
      rim.drum('#1f7ec4', s * 172, 26, sz * 174, 10, 12, 24, 12)
      rim.oval(gold, s * 172, 44, sz * 174, 11, 12, 11)
    }
  }
  scene.add(rim.mesh())

  // 4x4 grid of 16 hand-painted 3D İznik ceramic tiles (72x72 spacing)
  const tileGeo = new Model()
  tileGeo.box('#ffffff', 0, 0, 0, 66, 14, 66)
  const baseGeo = tileGeo.mesh().geometry
  const iznikMap = iznikTileTexture()
  const topGeo = new PlaneGeometry(58, 58)

  const colCool = new Color('#36d1e8')
  const colWarm = new Color('#ffbe1c')
  const colHot = new Color('#ff4229')

  const tiles = Array.from({ length: 16 }, (_, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const mat = new MeshPhongMaterial({ color: colCool.clone(), shininess: 45, specular: '#ffffff' })
    const mesh = new Mesh(baseGeo, mat)
    const topMat = new MeshBasicMaterial({ map: iznikMap, color: colCool.clone().lerp(new Color('#ffffff'), 0.45) })
    const top = new Mesh(topGeo, topMat)
    top.rotation.x = -Math.PI / 2
    top.position.y = 7.4
    mesh.add(top)
    const gx = (col - 1.5) * 72
    const gz = (row - 1.5) * 72
    mesh.position.set(gx, -4, gz)
    scene.add(mesh)
    return { mesh, mat, topMat, gx, gz }
  })

  // Rotating golden steam-sweeper bar across the center!
  const sweeper = new Group()
  const sm = new Model()
  sm.drum(gold, 0, 14, 0, 18, 22, 26, 16)
  sm.oval('#ff4529', 0, 30, 0, 12, 12, 12)
  sm.drum('#ff6824', 0, 14, 0, 5.5, 5.5, 290, 12, Math.PI / 2)
  for (const s of [-1, 1]) sm.oval(gold, s * 145, 14, 0, 9, 9, 9)
  sweeper.add(sm.mesh(0.75))
  scene.add(sweeper)

  const shadowMat = shadow()
  const cast = colors.map((col, id) => {
    const actor = athlete(id, -0.45)
    actor.body.scale.setScalar(0.86)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const shade = new Mesh(new PlaneGeometry(48, 40), shadowMat)
    shade.rotation.x = -Math.PI / 2
    const ring = new Mesh(new RingGeometry(18, 23, 28), new MeshBasicMaterial({ color: col }))
    ring.rotation.x = -Math.PI / 2
    scene.add(actor.body, shade, ring)
    return { ...actor, shade, ring, crown }
  })

  return (c: C, v: HotStonesView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    // Update 16 collapsing tiles
    tiles.forEach((tile, i) => {
      const st = v.tiles[i]
      if (st.gone > 0) {
        const drop = clamp((4.2 - st.gone) / 0.35, 0, 1)
        const rise = clamp(1 - st.gone / 0.4, 0, 1)
        tile.mesh.visible = drop < 1 || rise > 0
        tile.mesh.position.set(tile.gx, -4 - (drop - rise) * 62, tile.gz)
        tile.mesh.rotation.set(drop * 0.6, 0, drop * 0.4)
        tile.mat.color.copy(colHot)
      } else {
        tile.mesh.visible = true
        const shake = st.heat > 0.35 && !still ? Math.sin(t * 48 + i) * 2.2 * st.heat : 0
        tile.mesh.position.set(tile.gx + shake, -4, tile.gz)
        tile.mesh.rotation.set(0, 0, 0)
        if (st.heat < 0.5) tile.mat.color.copy(colCool).lerp(colWarm, st.heat * 2)
        else tile.mat.color.copy(colWarm).lerp(colHot, (st.heat - 0.5) * 2)
        tile.topMat.color.copy(tile.mat.color).lerp(new Color('#ffffff'), 0.42 - st.heat * 0.25)
      }
    })

    // Rotate central sweeper bar
    sweeper.rotation.y = -v.beamAngle

    // Update 4 racers
    for (const p of v.players) {
      const a = cast[p.id]
      const x = p.x - 195,
        z = p.y - 340
      const spd = clamp(Math.hypot(p.vx, p.vy) / 110, 0, 1)
      const hopArc = Math.sin(p.hop * Math.PI)
      const dive = p.air > 0 ? clamp((1.3 - p.air) / 0.35, 0, 1) : 0
      const back = p.air > 0 ? clamp(1 - p.air / 0.35, 0, 1) : 0
      const lift = p.air > 0 ? -52 * (dive - back) + 42 * Math.sin(Math.PI * back) : hopArc * 56
      a.body.position.set(x, 4 + lift, z)
      a.pose(t, p.air > 0 ? 0 : spd, clamp(p.vx / 120, -1, 1), 0, 0, clamp(p.stun, 0, 1), p.hop > 0 ? hopArc : p.air > 0 ? 0.8 : 0)
      if (p.air > 0) a.body.rotation.z += Math.sin(dive * Math.PI) * 1.6
      a.crown.visible = p.id === v.leader && p.air <= 0
      if (a.crown.visible) a.crown.rotation.y = t * 2.6
      a.shade.visible = a.ring.visible = p.air <= 0
      a.shade.position.set(x + 3, 4.4, z - 3)
      a.ring.position.set(x, 4.8, z)
      a.ring.material.color.set(p.id === v.me ? gold : colors[p.id])
    }

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createHotStones> | undefined
export function drawHotStones(c: C, v: HotStonesView) {
  draw ??= createHotStones()
  draw(c, v)
}
