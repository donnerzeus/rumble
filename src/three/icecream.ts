import { Group, Mesh, PerspectiveCamera, PlaneGeometry } from 'three'
import { W, H, clamp, colors } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete, leaderCrown } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const cream = '#fff7df',
  gold = '#ffdc29',
  red = '#ee3228',
  coneCol = '#e6a34c',
  coneDark = '#b87228'

const scoopColors = ['#ff5e84', '#6fe06a', '#ffdd38', '#fff5d6', '#7b432a', '#48d9ff']

function cartBackdrop() {
  const m = new Model()
  // Sunny neighborhood plaza ground & red-gold Maraş dondurma cart counter
  m.box('#f0d8a8', 0, -56, 0, 900, 12, 900)
  m.box('#c7432a', 0, -24, -120, 420, 74, 96)
  m.box('#fff5d6', 0, 14, -120, 434, 8, 108)
  // Striped red-and-gold Maraş awning overhead with hanging brass bells!
  for (let i = -5; i <= 5; i++) {
    m.box(i % 2 ? red : gold, i * 38, 198, -110, 38, 28, 56)
    m.oval(i % 2 ? red : gold, i * 38, 184, -84, 19, 9, 9)
  }
  for (const bx of [-135, -45, 45, 135]) {
    m.drum('#e8b228', bx, 174, -84, 4, 9, 13, 12)
  }
  // Cart corner brass posts
  for (const s of [-1, 1]) {
    m.drum(gold, s * 174, 96, -108, 6, 6, 176, 12)
  }
  return m.mesh()
}

function coneModel() {
  const m = new Model()
  m.drum(coneCol, 0, 22, 0, 20, 3, 44, 18)
  m.hoop(coneDark, 0, 42, 0, 20, 2.2)
  m.hoop(coneDark, 0, 28, 0, 14, 1.5)
  return m.mesh(0.85)
}

function scoopModel(col: string, golden = false) {
  const m = new Model()
  m.oval(col, 0, 4, 0, 20, 16, 20)
  // Scalloped ice cream base skirt
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6
    m.oval(col, Math.cos(a) * 14, -4, Math.sin(a) * 14, 8, 6, 8)
  }
  if (golden) {
    m.oval(cream, 0, 21, 0, 5.5, 5.5, 5.5)
  }
  return m.mesh(0.85)
}

export type StackedScoop = { dx: number; col: number; golden: boolean }
export type FallingScoop = { x: number; y: number; col: number; golden: boolean; active: boolean }

export type IceCreamView = {
  time: number
  swingX: number
  nextCol: number
  nextGolden: boolean
  falling: FallingScoop
  stacks: StackedScoop[][]
  leader: number
  wobble: number
}

function createIceCream() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1fa2ee'],
    [0.54, '#7be5ff'],
    [1, '#fff2cc'],
  ])

  const camera = new PerspectiveCamera(40, W / H, 10, 2200)
  camera.position.set(0, 132, 470)
  camera.lookAt(0, 86, -24)

  scene.add(cartBackdrop())

  // Rival cones arranged in the background (id 1, 2, 3) + Player's big hero cone in front-center (id 0)!
  const lanePos: [number, number, number][] = [
    [0, 10, 52],
    [-116, 22, -76],
    [0, 22, -88],
    [116, 22, -76],
  ]

  const mat = shadow()
  const actors = colors.map((_, id) => {
    const actor = athlete(id, -0.1)
    actor.body.scale.setScalar(id === 0 ? 0.72 : 0.68)
    const [lx, ly, lz] = lanePos[id]
    actor.body.position.set(lx + (id === 0 ? -62 : -36), ly, lz - 6)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const shade = new Mesh(new PlaneGeometry(46, 38), mat)
    shade.rotation.x = -Math.PI / 2
    shade.position.set(lx, ly + 1, lz)
    const cone = coneModel()
    cone.scale.setScalar(id === 0 ? 1.16 : 0.82)
    cone.position.set(lx, ly, lz)
    const tower = new Group()
    tower.position.set(lx, ly + (id === 0 ? 48 : 34), lz)
    scene.add(actor.body, shade, cone, tower)
    return { ...actor, crown, tower }
  })

  // Pre-build reusable scoop meshes for each stack (up to 14 scoops per player)
  const pool = actors.map((a, id) =>
    Array.from({ length: 14 }, (_, idx) => {
      const g = new Group()
      const variants = scoopColors.map((col) => {
        const mesh = scoopModel(col, false)
        mesh.visible = false
        g.add(mesh)
        return mesh
      })
      const goldMesh = scoopModel(gold, true)
      goldMesh.visible = false
      g.add(goldMesh)
      g.scale.setScalar(id === 0 ? 1.06 : 0.72)
      g.visible = false
      a.tower.add(g)
      return { g, variants, goldMesh, idx }
    }),
  )

  // Overhead Maraş metal scoop rod swinging the next scoop!
  const rodGroup = new Group()
  const rm = new Model()
  rm.drum('#cfdbe8', 0, 56, 0, 3.5, 3.5, 110, 10)
  rm.drum(gold, 0, 4, 0, 8, 8, 8, 12)
  rodGroup.add(rm.mesh(0.6))
  const swingVariants = scoopColors.map((col) => {
    const mesh = scoopModel(col, false)
    mesh.position.y = -12
    mesh.visible = false
    rodGroup.add(mesh)
    return mesh
  })
  const swingGold = scoopModel(gold, true)
  swingGold.position.y = -12
  swingGold.visible = false
  rodGroup.add(swingGold)
  scene.add(rodGroup)

  // Falling scoop group
  const fallGroup = new Group()
  const fallVariants = scoopColors.map((col) => {
    const mesh = scoopModel(col, false)
    mesh.visible = false
    fallGroup.add(mesh)
    return mesh
  })
  const fallGold = scoopModel(gold, true)
  fallGold.visible = false
  fallGroup.add(fallGold)
  fallGroup.visible = false
  scene.add(fallGroup)

  return (c: C, v: IceCreamView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    // Smooth camera pan upward as player's delicious tower grows sky-high!
    const myH = v.stacks[0].length * 22
    const camY = 132 + Math.max(0, myH - 55) * 0.78
    camera.position.y += (camY - camera.position.y) * (still ? 1 : 0.14)
    camera.lookAt(0, 86 + Math.max(0, myH - 55) * 0.65, -24)

    // Position swinging Maraş ice-cream rod right above player's current stack top
    const rodBaseY = 128 + myH
    rodGroup.visible = !v.falling.active
    rodGroup.position.set(v.swingX, rodBaseY, 52)
    rodGroup.rotation.z = -v.swingX * 0.0024
    swingVariants.forEach((m, i) => (m.visible = !v.nextGolden && i === v.nextCol % scoopColors.length))
    swingGold.visible = v.nextGolden

    // Falling scoop
    fallGroup.visible = v.falling.active
    if (v.falling.active) {
      fallGroup.position.set(v.falling.x, v.falling.y, 52)
      fallGroup.rotation.z = Math.sin(t * 14) * 0.12
      fallVariants.forEach((m, i) => (m.visible = !v.falling.golden && i === v.falling.col % scoopColors.length))
      fallGold.visible = v.falling.golden
    }

    // Update all 4 towers & cheering mascots
    actors.forEach((a, id) => {
      const stack = v.stacks[id]
      a.tower.rotation.z = id === 0 ? Math.sin(t * 4.5) * clamp(v.wobble * 0.04, 0, 0.14) : Math.sin(t * 3 + id) * 0.03
      a.crown.visible = id === v.leader
      if (a.crown.visible) a.crown.rotation.y = t * 2.5
      a.pose(t, 0.18, Math.sin(t * 2 + id) * 0.14, 0, 0, 0, id === v.leader ? Math.abs(Math.sin(t * 5)) * 0.45 : 0)

      const stepY = id === 0 ? 22 : 15
      pool[id].forEach((slot, i) => {
        const s = stack[i]
        slot.g.visible = !!s
        if (!s) return
        slot.g.position.set(s.dx * (id === 0 ? 1 : 0.55), i * stepY, 0)
        slot.variants.forEach((m, ci) => (m.visible = !s.golden && ci === s.col % scoopColors.length))
        slot.goldMesh.visible = s.golden
      })
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createIceCream> | undefined
export function drawIceCream(c: C, v: IceCreamView) {
  draw ??= createIceCream()
  draw(c, v)
}
