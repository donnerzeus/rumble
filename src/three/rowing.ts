import {
  Group,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  ShaderMaterial,
} from 'three'
import { W, H, colors } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete, leaderCrown } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, skyTexture } from './stage.ts'

const cream = '#fff7df',
  gold = '#ffdc29',
  red = '#ee3228',
  wood = '#c97b38'

function sandalBoat(col: string) {
  const g = new Group()
  const m = new Model()
  // Charming wooden Turkish Golden Horn rowboat (sandal)
  m.oval(col, 0, 4, 0, 22, 10, 46)
  m.oval(cream, 0, 9, 0, 20, 4, 42)
  m.box(wood, 0, 10, 4, 32, 3.5, 10)
  g.add(m.mesh(0.8))

  // Left & Right animated wooden oars!
  const oars = [-1, 1].map((s) => {
    const om = new Model()
    om.drum('#e8b266', s * 22, 0, 0, 2.2, 2.2, 38, 8, Math.PI / 2)
    om.box(gold, s * 40, 0, 0, 14, 3, 7)
    const oar = om.mesh(0.6)
    oar.position.set(s * 14, 12, 0)
    g.add(oar)
    return { s, oar }
  })
  return { g, oars }
}

function banksAndFinish() {
  const g = new Group()
  const m = new Model()
  // Colorful Balat / Golden Horn waterfront houses scrolling on left & right banks!
  const bankCols = ['#ff8e66', '#ffd26b', '#6adcd2', '#ff7066', '#ffe8a3']
  for (let i = 0; i < 14; i++) {
    const z = 140 - i * 90
    for (const s of [-1, 1]) {
      const h = 44 + ((i * 23 + (s > 0 ? 11 : 0)) % 36)
      m.box('#8f5932', s * 188, 4, z, 52, 20, 88)
      m.box(bankCols[(i + (s > 0 ? 2 : 0)) % bankCols.length], s * 194, 14 + h / 2, z, 44, h, 56)
      m.box('#d9452a', s * 194, 17 + h, z, 48, 8, 60)
    }
    // Floating red-and-white lane marker buoys
    for (const lx of [-66, 0, 66]) {
      m.oval(i % 2 ? red : cream, lx, 2, z, 4.5, 4.5, 4.5)
    }
  }
  g.add(m.mesh())
  return g
}

function finishArch() {
  const m = new Model()
  for (const s of [-1, 1]) {
    m.drum(cream, s * 146, 38, 0, 7, 9, 78, 12)
    m.oval(gold, s * 146, 80, 0, 11, 11, 11)
  }
  m.box(red, 0, 70, 0, 296, 18, 6)
  m.box(gold, 0, 70, 3.5, 112, 10, 2)
  return m.mesh()
}

export type RowRacer = { id: number; dist: number; speed: number; leftAnim: number; rightAnim: number }
export type RowView = {
  time: number
  racers: RowRacer[]
  targetDist: number
  leader: number
  me: number
}

function createRowing() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1396eb'],
    [0.54, '#5edcff'],
    [1, '#e6faff'],
  ])

  const camera = new PerspectiveCamera(42, W / H, 10, 2400)
  camera.position.set(0, 295, 480)
  camera.lookAt(0, 10, -40)

  // Sparkling animated Golden Horn GLSL sea!
  const uTime = { value: 0 }
  const uScroll = { value: 0 }
  const sea = new Mesh(
    new PlaneGeometry(2200, 2400),
    new ShaderMaterial({
      uniforms: { uTime, uScroll },
      vertexShader: `varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `
      uniform float uTime, uScroll; varying vec2 p;
      void main(){
        float z = p.y - uScroll;
        float a = sin(p.x*.055 + uTime*2.) + cos(z*.065 + uTime*1.5);
        vec3 c = mix(vec3(.04,.46,.82), vec3(.1,.82,.94), 1.-smoothstep(-450.,250.,p.y));
        c += .035*a + vec3(.28,.24,.16)*smoothstep(1.62,1.8,a);
        gl_FragColor = vec4(c,1.);
      }`,
    }),
  )
  sea.rotation.x = -Math.PI / 2
  sea.position.y = -2
  scene.add(sea)

  const banks = banksAndFinish()
  const finish = finishArch()
  scene.add(banks, finish)

  const laneX = [-90, -30, 30, 90]
  const boats = colors.map((col, id) => {
    const boat = sandalBoat(col)
    const actor = athlete(id, -0.25)
    actor.body.scale.setScalar(0.68)
    actor.body.position.set(0, 11, 4)
    actor.body.rotation.y = Math.PI
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    boat.g.add(actor.body)
    scene.add(boat.g)
    return { ...boat, actor, crown }
  })

  return (c: C, v: RowView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time
    const camDist = v.racers[v.me].dist
    uTime.value = t
    uScroll.value = camDist * 2.4

    banks.position.z = (camDist * 2.4) % 180
    finish.position.z = 70 - (v.targetDist - camDist) * 2.4
    finish.visible = finish.position.z > -900 && finish.position.z < 300

    v.racers.forEach((r, id) => {
      const b = boats[id]
      const z = 70 - (r.dist - camDist) * 2.4
      b.g.position.set(laneX[id], Math.sin(t * 4.5 + id) * 2, z)
      b.g.rotation.z = (r.rightAnim - r.leftAnim) * 0.14
      b.oars[0].oar.rotation.y = -0.35 + Math.sin(r.leftAnim * Math.PI) * 1.1
      b.oars[1].oar.rotation.y = 0.35 - Math.sin(r.rightAnim * Math.PI) * 1.1
      b.actor.pose(t, Math.min(1, r.speed / 45), 0, 0, Math.max(r.leftAnim, r.rightAnim), 0, 0)
      b.crown.visible = id === v.leader
      if (b.crown.visible) b.crown.rotation.y = t * 2.5
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createRowing> | undefined
export function drawRowing(c: C, v: RowView) {
  draw ??= createRowing()
  draw(c, v)
}
