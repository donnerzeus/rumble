import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  Vector3,
} from 'three'
import { W, H, clamp, colors } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete, leaderCrown } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const cream = '#fff7df',
  ink = '#152442',
  gold = '#ffdc29',
  red = '#ee3228'

function trampolineArena() {
  const m = new Model()
  // Grassy fairground park floor far below + cheerful skyline rooftops
  m.box('#6fc24c', 0, -56, 0, 1200, 12, 1200)
  for (const [x, h, col] of [
    [-168, 92, '#ff8e66'],
    [-82, 74, '#70dbd0'],
    [82, 82, '#ffd06b'],
    [168, 96, '#ff7d6b'],
  ] as const) {
    m.box(col, x, -50 + h / 2, -260, 68, h, 46)
    m.box('#dc452a', x, -50 + h + 5, -260, 74, 10, 52)
  }
  // Silver legs supporting the giant carnival trampoline
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6
    m.drum('#cddae6', Math.cos(a) * 144, -26, Math.sin(a) * 144, 7, 8, 56, 10)
  }
  // Giant colorful padded trampoline rim + royal blue spring bed + golden center emblem!
  m.drum(ink, 0, -4, 0, 154, 158, 16, 36)
  m.hoop(red, 0, 4, 0, 146, 15)
  m.hoop(gold, 0, 6, 0, 134, 5)
  m.drum('#1d4b96', 0, 1, 0, 130, 130, 6, 36)
  m.drum('#2763bd', 0, 4.2, 0, 92, 92, 1.5, 36)
  m.hoop(gold, 0, 5.2, 0, 46, 3.2)
  return m.mesh()
}

function starProp(mega: boolean) {
  const m = new Model()
  const col = mega ? '#58f2ff' : gold
  const r = mega ? 15 : 11
  m.oval(col, 0, 0, 0, r, r, r * 0.55)
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5
    m.oval(mega ? gold : cream, Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, 0, r * 0.42, r * 0.42, r * 0.35)
  }
  return m.mesh(0.75)
}

function spikyBalloonModel() {
  const m = new Model()
  m.oval(red, 0, 0, 0, 16, 18, 16)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6
    m.oval(ink, Math.cos(a) * 16, Math.sin(a) * 16, 0, 4, 4, 4)
  }
  m.oval('#ff9a8a', -5, 6, 11, 4.5, 3.5, 2)
  return m.mesh(0.8)
}

export type TrampPlayer = { id: number; x: number; z: number; h: number; vx: number; vz: number; stomp: boolean; stun: number }
export type TrampItem = { x: number; z: number; h: number; kind: 'star' | 'mega' | 'bomb'; active: boolean }

export type TrampView = {
  time: number
  players: TrampPlayer[]
  items: TrampItem[]
  matDip: number
  leader: number
  me: number
}

const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 325, 445)
camera.lookAt(0, 34, -12)
camera.updateMatrixWorld()

const proj = new Vector3()
export function projectTramp(x: number, z: number, h = 24) {
  const p = proj.set(x, h, z).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function createTrampoline() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#189ef0'],
    [0.52, '#6ce2ff'],
    [1, '#fff2cc'],
  ])

  const arena = trampolineArena()
  scene.add(arena)

  const shadowMat = shadow()
  const cast = colors.map((col, id) => {
    const actor = athlete(id, -0.3)
    actor.body.scale.setScalar(0.86)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const shade = new Mesh(new PlaneGeometry(46, 38), shadowMat)
    shade.rotation.x = -Math.PI / 2
    shade.position.y = 5.6
    const ring = new Mesh(new RingGeometry(17, 22, 28), new MeshBasicMaterial({ color: col }))
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 5.8
    scene.add(actor.body, shade, ring)
    return { ...actor, crown, shade, ring }
  })

  // Collectible stars & spiky red balloons floating above the trampoline
  const itemPool = Array.from({ length: 10 }, () => {
    const g = new Group()
    const s = starProp(false)
    const m = starProp(true)
    const b = spikyBalloonModel()
    g.add(s, m, b)
    g.visible = false
    scene.add(g)
    return { g, s, m, b }
  })

  return (c: C, v: TrampView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    arena.position.y = -v.matDip * 8

    for (const p of v.players) {
      const a = cast[p.id]
      a.body.position.set(p.x, 6 + p.h, p.z)
      const spd = clamp(Math.hypot(p.vx, p.vz) / 110, 0, 1)
      a.pose(t, spd, clamp(p.vx / 110, -1, 1), 0, p.stomp ? 1 : 0, clamp(p.stun, 0, 1), clamp(p.h / 110, 0, 1))
      a.crown.visible = p.id === v.leader
      if (a.crown.visible) a.crown.rotation.y = t * 2.6
      const shScale = clamp(1.1 - p.h / 180, 0.35, 1.1)
      a.shade.position.set(p.x + 2, 5.6, p.z - 2)
      a.shade.scale.setScalar(shScale)
      a.ring.position.set(p.x, 5.8, p.z)
      a.ring.material.color.set(p.id === v.me ? gold : colors[p.id])
    }

    itemPool.forEach((slot, i) => {
      const it = v.items[i]
      slot.g.visible = !!it && it.active
      if (!slot.g.visible || !it) return
      slot.g.position.set(it.x, it.h + Math.sin(t * 4.5 + i) * 5, it.z)
      slot.g.rotation.y = t * (it.kind === 'bomb' ? 1.4 : 3.2) + i
      slot.s.visible = it.kind === 'star'
      slot.m.visible = it.kind === 'mega'
      slot.b.visible = it.kind === 'bomb'
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createTrampoline> | undefined
export function drawTrampoline(c: C, v: TrampView) {
  draw ??= createTrampoline()
  draw(c, v)
}
