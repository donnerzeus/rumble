import { BoxGeometry, Group, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry } from 'three'
import { W, H, colors } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete, leaderCrown } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const gold = '#ffcf18',
  silver = '#d8e4f0',
  bronze = '#e69452',
  cream = '#fff7e0',
  ink = '#172848',
  red = '#f0392b'

function trophyModel() {
  const m = new Model()
  // Base pedestal
  m.drum(ink, 0, -24, 0, 18, 22, 10, 20)
  m.drum(gold, 0, -17, 0, 14, 16, 5, 20)
  // Stem
  m.drum(gold, 0, -6, 0, 5.5, 9, 18, 16)
  m.hoop('#ffe966', 0, -6, 0, 7.5, 2.2)
  // Cup bowl
  m.drum(gold, 0, 16, 0, 22, 11, 28, 24)
  m.hoop('#fff39e', 0, 30, 0, 22, 2.6)
  // Twin curved golden handles
  for (const s of [-1, 1]) {
    m.stroke(gold, 3.2, [s * 18, 26, 0], [s * 30, 22, 0], [s * 28, 10, 0], [s * 14, 6, 0])
  }
  // Emblem star on front
  m.oval('#fff9c4', 0, 17, 17.5, 6.5, 6.5, 2.5)
  return m.mesh(1.1)
}

function createPodiumScene() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#167ad9'],
    [0.48, '#4ec8ff'],
    [0.82, '#ffd68c'],
    [1, '#fff3cf'],
  ])

  const camera = new PerspectiveCamera(42, W / H, 10, 1800)
  camera.position.set(0, 124, 575)
  camera.lookAt(0, 8, 0)

  // Festive Bosphorus waterfront ceremony stage + distant sea
  const stage = new Model()
  stage.box('#1daae0', 0, -40, -180, 1400, 14, 700)
  stage.drum('#8f4c2a', 0, -14, 0, 210, 225, 28, 36)
  stage.drum('#d98d48', 0, 0, 0, 204, 208, 6, 36)
  stage.hoop(gold, 0, 3, 0, 202, 3.5)
  // Red carpet runner
  stage.box(red, 0, 3.5, 62, 74, 2, 160)
  stage.box(gold, -38, 3.8, 62, 4, 2, 160)
  stage.box(gold, 38, 3.8, 62, 4, 2, 160)
  // Festive backdrop arch pillars
  for (const s of [-1, 1]) {
    stage.drum(cream, s * 138, 72, -88, 10, 12, 144, 14)
    stage.oval(gold, s * 138, 148, -88, 14, 14, 14)
  }
  stage.stroke(gold, 5, [-138, 144, -88], [-70, 178, -88], [0, 188, -88], [70, 178, -88], [138, 144, -88])
  scene.add(stage.mesh())

  // 4 tiered pedestals fanned out in a clean arc so all 4 characters are 100% visible with zero overlap
  const slots = [
    { x: -24, z: -6, h: 56, col: gold },
    { x: 40, z: 6, h: 40, col: silver },
    { x: -90, z: 16, h: 28, col: bronze },
    { x: 96, z: 24, h: 16, col: '#5c7596' },
  ]
  const pedestals = slots.map((s) => {
    const pm = new Model()
    pm.box(ink, 0, s.h / 2, 0, 62, s.h, 58)
    pm.box(s.col, 0, s.h / 2, 0, 56, s.h - 2, 52)
    pm.box(cream, 0, s.h + 2, 0, 64, 5, 60)
    const mesh = pm.mesh()
    mesh.position.set(s.x, 3, s.z)
    scene.add(mesh)
    return { ...s, mesh }
  })

  const mat = shadow()
  const cast = colors.map((_, id) => {
    const actor = athlete(id, -0.1)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const shade = new Mesh(new PlaneGeometry(52, 44), mat)
    shade.rotation.x = -Math.PI / 2
    scene.add(actor.body, shade)
    return { id, ...actor, crown, shade }
  })

  const trophy = trophyModel()
  trophy.scale.setScalar(0.84)
  trophy.position.set(0, 162, -38)
  scene.add(trophy)

  // Floating celebratory golden stars orbiting the stage
  const sparkles = Array.from({ length: 10 }, (_, i) => {
    const sm = new Model()
    sm.oval(i % 2 ? gold : cream, 0, 0, 0, 5, 5, 3)
    const mesh = sm.mesh()
    const g = new Group()
    g.add(mesh)
    scene.add(g)
    return g
  })

  // 20 tumbling 3D celebratory confetti ribbons floating across the championship stage
  const confPalette = [gold, red, '#38d9f5', cream, '#52e066']
  const confGeo = new BoxGeometry(9, 5, 1.2)
  const confetti3D = Array.from({ length: 20 }, (_, i) => {
    const mesh = new Mesh(confGeo, new MeshBasicMaterial({ color: confPalette[i % confPalette.length] }))
    scene.add(mesh)
    return {
      mesh,
      x: -165 + ((i * 53) % 330),
      z: -60 + ((i * 37) % 130),
      speed: 32 + (i % 4) * 12,
      phase: (i * 0.17) % 1,
      spin: 2.2 + (i % 5) * 0.8,
    }
  })

  return (c: C, order: number[], leaders: number[], t: number) => {
    const still = reduced.matches
    const time = still ? 0 : t

    // Gentle celebratory camera sweep framed in upper half above the standings panel
    camera.position.set(Math.sin(time * 0.55) * 42, 124 + Math.sin(time * 0.9) * 8, 575)
    camera.lookAt(0, 8, 0)

    trophy.rotation.y = time * 1.4
    trophy.position.y = 162 + Math.sin(time * 2.8) * 6

    sparkles.forEach((sp, i) => {
      const a = time * 0.7 + (i * Math.PI * 2) / sparkles.length
      sp.position.set(Math.cos(a) * (125 + (i % 3) * 28), 75 + ((i * 23) % 95) + Math.sin(time * 3 + i) * 10, Math.sin(a) * 90 - 20)
      sp.rotation.y = time * 4 + i
      sp.scale.setScalar(0.75 + Math.sin(time * 5 + i) * 0.35)
    })

    confetti3D.forEach((cf, i) => {
      const fall = (cf.phase + (time * cf.speed) / 220) % 1
      cf.mesh.position.set(
        cf.x + Math.sin(time * 2.1 + i) * 18,
        215 - fall * 210,
        cf.z + Math.cos(time * 1.7 + i) * 12,
      )
      cf.mesh.rotation.set(time * cf.spin + i, time * cf.spin * 0.7 + i * 0.5, Math.sin(time * 3 + i) * 0.6)
    })

    order.forEach((id, rank) => {
      const actor = cast[id]
      const slot = pedestals[rank]
      const isChamp = leaders.includes(id)
      const hop = isChamp ? Math.abs(Math.sin(time * 5.2 + rank)) * 22 : rank < 3 ? Math.abs(Math.sin(time * 3.4 + rank)) * 6 : 0
      const baseY = slot.h + 5
      actor.body.position.set(slot.x, baseY + hop, slot.z)
      actor.body.scale.setScalar(isChamp ? 1.06 : 0.94)
      actor.pose(
        time,
        isChamp ? 0.45 : 0.15,
        Math.sin(time * 2.2 + id) * 0.18,
        0,
        0,
        rank === 3 && !isChamp ? 0.55 : 0,
        isChamp ? hop / 22 : 0,
      )
      actor.crown.visible = isChamp
      if (isChamp) actor.crown.rotation.y = time * 2.4
      actor.shade.position.set(slot.x, baseY + 0.5, slot.z)
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createPodiumScene> | undefined
export function drawPodium(c: C, order: number[], leaders: number[], t: number) {
  draw ??= createPodiumScene()
  draw(c, order, leaders, t)
}
