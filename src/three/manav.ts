import { Group, PerspectiveCamera } from 'three'
import { W, H } from '../engine.ts'
import type { C } from '../art.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, skyTexture } from './stage.ts'

const cream = '#fff7df',
  ink = '#152442',
  gold = '#ffdc29',
  red = '#ee3228'

const focal = 920

function manavStand() {
  const m = new Model()
  // Warm sunlit cream-and-wood Istanbul corner manav backsplash so green watermelons POP with high contrast!
  m.box('#f2dcab', 0, 0, -140, 560, 740, 20)
  for (let y = -160; y <= 180; y += 44) m.box('#e3c58a', 0, y, -129, 540, 4, 2)
  for (let i = -5; i <= 5; i++) {
    m.box(i % 2 ? '#2fa852' : cream, i * 44, 232, -108, 44, 38, 44)
    m.oval(i % 2 ? '#2fa852' : cream, i * 44, 212, -88, 22, 11, 10)
  }
  // Wooden produce counter at the bottom where fruits launch from!
  m.box('#8f4c24', 0, -242, -70, 440, 120, 80)
  m.box('#d68b42', 0, -182, -70, 452, 12, 88)
  return m.mesh()
}

function watermelonModel() {
  const m = new Model()
  m.oval('#22a648', 0, 0, 0, 27, 23, 23)
  // Smooth embedded dark-green longitudinal watermelon bands (zero detached floating edges!)
  m.oval('#13692c', 0, 0, 0, 28, 23.6, 8)
  m.oval('#13692c', 0, 0, 0, 8, 23.6, 24)
  m.drum('#6b4423', 0, 24, 0, 2.5, 3, 7, 8)
  return m.mesh(0.85)
}

function melonModel() {
  const m = new Model()
  m.oval('#ffca28', 0, 0, 0, 25, 22, 22)
  m.oval('#ffe98a', -7, 7, 15, 8, 6, 4)
  return m.mesh(0.85)
}

function goldenPomegranateModel() {
  const m = new Model()
  m.oval(gold, 0, 0, 0, 24, 24, 24)
  m.drum(gold, 0, 24, 0, 10, 6, 10, 8)
  m.oval(cream, -7, 7, 17, 7, 7, 4)
  return m.mesh(0.9)
}

function bombUrchinModel() {
  const m = new Model()
  m.oval(ink, 0, 0, 0, 22, 22, 22)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6
    m.oval(red, Math.cos(a) * 21, Math.sin(a) * 21, 0, 5.5, 5.5, 5.5)
  }
  m.oval(gold, 0, 24, 0, 6, 6, 6)
  return m.mesh(0.8)
}

function slicedHalfModel(col: string) {
  const m = new Model()
  m.oval(col, 0, 0, 0, 22, 11, 18)
  m.oval('#ff4d58', 0, -5, 4, 18, 7, 14)
  return m.mesh(0.7)
}

export type FruitKind = 'karpuz' | 'kavun' | 'altin' | 'bomba'
export type FlyingFruit = {
  id: number
  kind: FruitKind
  x: number
  y: number
  vx: number
  vy: number
  rot: number
  sliced: boolean
  sliceAge: number
}

export type ManavView = {
  time: number
  fruits: FlyingFruit[]
}

function createManav() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1fa2ee'],
    [0.52, '#7ce6ff'],
    [1, '#fff3cc'],
  ])

  // Camera aligned 1:1 with screen pixels at z=0!
  const camera = new PerspectiveCamera((Math.atan(H / 2 / focal) * 360) / Math.PI, W / H, 20, 2200)
  camera.position.set(0, 0, focal)
  camera.lookAt(0, 0, 0)

  scene.add(manavStand())

  const pool = Array.from({ length: 12 }, () => {
    const g = new Group()
    const karpuz = watermelonModel()
    const kavun = melonModel()
    const altin = goldenPomegranateModel()
    const bomba = bombUrchinModel()
    const halfL = slicedHalfModel('#229942')
    const halfR = slicedHalfModel('#229942')
    g.add(karpuz, kavun, altin, bomba, halfL, halfR)
    g.visible = false
    scene.add(g)
    return { g, karpuz, kavun, altin, bomba, halfL, halfR }
  })

  return (c: C, v: ManavView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time

    pool.forEach((slot, i) => {
      const f = v.fruits[i]
      slot.g.visible = !!f
      if (!f) return
      slot.g.position.set(f.x - W / 2, H / 2 - f.y, 0)
      if (!f.sliced) {
        slot.g.rotation.set(t * 2.1 + f.id, t * 2.6 + f.id, f.rot)
        slot.karpuz.visible = f.kind === 'karpuz'
        slot.kavun.visible = f.kind === 'kavun'
        slot.altin.visible = f.kind === 'altin'
        slot.bomba.visible = f.kind === 'bomba'
        slot.halfL.visible = slot.halfR.visible = false
      } else {
        slot.g.rotation.set(0, 0, 0)
        slot.karpuz.visible = slot.kavun.visible = slot.altin.visible = slot.bomba.visible = false
        slot.halfL.visible = slot.halfR.visible = true
        const sp = 14 + f.sliceAge * 135
        slot.halfL.position.set(-sp, -f.sliceAge * 40, 6)
        slot.halfL.rotation.z = f.sliceAge * 6
        slot.halfR.position.set(sp, -f.sliceAge * 40, 6)
        slot.halfR.rotation.z = -f.sliceAge * 6
      }
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createManav> | undefined
export function drawManav(c: C, v: ManavView) {
  draw ??= createManav()
  draw(c, v)
}
