import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  ShaderMaterial,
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

function spinnerWheel() {
  const g = new Group()
  const m = new Model()
  // Colorful 8-slice carnival turntable suspended over turquoise water!
  m.drum(ink, 0, -10, 0, 148, 154, 18, 36)
  m.drum('#ffcf24', 0, -1, 0, 142, 144, 6, 36)
  // Alternating carnival pie spokes & raised bumpers on the spinning wheel
  const sliceCols = [red, '#28b8f0', '#48d66b', '#ff8c24']
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8
    m.box(sliceCols[i % 4], Math.cos(a) * 66, 2.5, Math.sin(a) * 66, 118, 2, 24, -a)
  }
  m.hoop(cream, 0, 4, 0, 140, 4)
  // Central brass carousel finial spire
  m.drum(gold, 0, 18, 0, 14, 18, 32, 16)
  m.oval(red, 0, 38, 0, 12, 12, 12)
  // Twin low radial sweeper bumpers that rotate with the wheel!
  for (const s of [-1, 1]) {
    m.box(red, s * 72, 10, 0, 96, 12, 10)
    m.box(cream, s * 72, 16.5, 0, 96, 2.5, 10)
  }
  g.add(m.mesh(0.75))
  return g
}

function coinModel() {
  const m = new Model()
  m.drum(gold, 0, 0, 0, 12, 12, 4, 16, Math.PI / 2)
  m.oval(cream, 0, 0, 2.4, 5, 5, 1.5)
  return m.mesh(0.65)
}

export type SpinPlayer = { id: number; x: number; z: number; vx: number; vz: number; dash: number; out: boolean; fall: number }
export type SpinCoin = { x: number; z: number; active: boolean }
export type CarouselView = {
  time: number
  wheelAngle: number
  players: SpinPlayer[]
  coins: SpinCoin[]
  leader: number
  me: number
}

const camera = new PerspectiveCamera(41, W / H, 10, 2200)
camera.position.set(0, 415, 395)
camera.lookAt(0, 4, -8)
camera.updateMatrixWorld()

const proj = new Vector3()
export function projectCarousel(x: number, z: number, h = 24) {
  const p = proj.set(x, h, z).project(camera)
  return { x: (W / 2) * (1 + p.x), y: (H / 2) * (1 - p.y) }
}

function createCarousel() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1494eb'],
    [0.52, '#5edcff'],
    [1, '#dff9ff'],
  ])

  const uTime = { value: 0 }
  const water = new Mesh(
    new PlaneGeometry(2200, 2200),
    new ShaderMaterial({
      uniforms: { uTime },
      vertexShader: `varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `
      uniform float uTime; varying vec2 p;
      void main(){
        float a=sin(p.x*.045+uTime*1.8)+cos(p.y*.08+uTime*1.3);
        vec3 c=mix(vec3(.04,.46,.82),vec3(.1,.82,.94),1.-smoothstep(-260.,260.,p.y));
        c+=.035*a+vec3(.24,.22,.16)*smoothstep(1.62,1.8,a);
        gl_FragColor=vec4(c,1.);
      }`,
    }),
  )
  water.rotation.x = -Math.PI / 2
  water.position.y = -24
  scene.add(water)

  const wheel = spinnerWheel()
  scene.add(wheel)

  const coinMeshes = Array.from({ length: 6 }, () => {
    const cm = coinModel()
    cm.visible = false
    scene.add(cm)
    return cm
  })

  const shadowMat = shadow()
  const cast = colors.map((col, id) => {
    const actor = athlete(id, -0.35)
    actor.body.scale.setScalar(0.84)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const shade = new Mesh(new PlaneGeometry(46, 38), shadowMat)
    shade.rotation.x = -Math.PI / 2
    const ring = new Mesh(new RingGeometry(17, 22, 26), new MeshBasicMaterial({ color: col }))
    ring.rotation.x = -Math.PI / 2
    scene.add(actor.body, shade, ring)
    return { ...actor, crown, shade, ring }
  })

  return (c: C, v: CarouselView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time
    uTime.value = t

    wheel.rotation.y = v.wheelAngle

    coinMeshes.forEach((cm, i) => {
      const co = v.coins[i]
      cm.visible = !!co && co.active
      if (cm.visible && co) {
        cm.position.set(co.x, 18 + Math.sin(t * 5 + i) * 4, co.z)
        cm.rotation.y = t * 4 + i
      }
    })

    for (const p of v.players) {
      const a = cast[p.id]
      const y = p.out ? -p.fall * 85 : 4
      a.body.position.set(p.x, y, p.z)
      const spd = clamp(Math.hypot(p.vx, p.vz) / 110, 0, 1)
      a.pose(t, spd, clamp(p.vx / 120, -1, 1), 0, clamp(p.dash / 0.18, 0, 1), p.out ? 0.9 : 0, p.out ? 1 : 0)
      a.crown.visible = p.id === v.leader && !p.out
      if (a.crown.visible) a.crown.rotation.y = t * 2.5
      a.shade.visible = a.ring.visible = !p.out
      a.shade.position.set(p.x + 2, 4.6, p.z - 2)
      a.ring.position.set(p.x, 4.8, p.z)
      a.ring.material.color.set(p.id === v.me ? gold : colors[p.id])
    }

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createCarousel> | undefined
export function drawCarousel(c: C, v: CarouselView) {
  draw ??= createCarousel()
  draw(c, v)
}
