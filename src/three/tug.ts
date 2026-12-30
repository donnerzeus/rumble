import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  ShaderMaterial,
  SphereGeometry,
} from 'three'
import { W, H, clamp, colors } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'

const red = '#ee3228',
  stone = '#e0d2b8'

function parkFountain() {
  const m = new Model()
  // Sunny neighborhood park cobblestone plaza with a circular Turkish marble fountain pool in the center!
  m.box('#6dbd4a', 0, -14, 0, 1200, 12, 1200)
  m.box(stone, 0, -6, 0, 390, 8, 520)
  // Decorative marble curbs flanking the central fountain
  m.drum('#f5ebd6', 0, 2, 0, 74, 78, 12, 32)
  m.drum('#2488b8', 0, 3, 0, 62, 62, 11, 32)
  // Park benches & cypress trees in the background
  for (const s of [-1, 1]) {
    m.drum('#784220', s * 158, 22, -185, 8, 10, 44, 10)
    m.drum('#2f8f3d', s * 158, 72, -185, 4, 28, 76, 12)
    m.drum('#3ca84a', s * 130, 56, -210, 4, 22, 62, 12)
  }
  return m.mesh()
}

function tugRopeModel() {
  const g = new Group()
  const m = new Model()
  // Thick braided golden-hemp tug rope stretched along Z (from bottom team +Z to top team -Z)
  m.drum('#d99838', 0, 0, 0, 5.5, 5.5, 290, 12, Math.PI / 2)
  // Bright crimson bandana ribbon tied right at the center knot!
  m.oval(red, 0, 0, 0, 10, 10, 8)
  m.box(red, 10, -10, 0, 7, 18, 4, 0.35)
  m.box(red, -10, -10, 0, 7, 18, 4, -0.35)
  g.add(m.mesh(0.7))
  return g
}

export type TugView = {
  time: number
  ropeZ: number // -100 (rivals win) .. +100 (our team wins!)
  pullBurst: number
  rivalBurst: number
  flip: boolean // The viewer plays for Frog & Bunny, so that pair stands at the front
  surgeNow: boolean
}

function createTug() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1aa0ee'],
    [0.54, '#73e2ff'],
    [1, '#fff0cc'],
  ])

  const camera = new PerspectiveCamera(40, W / H, 10, 2200)
  camera.position.set(165, 275, 395)
  camera.lookAt(0, 18, 0)

  scene.add(parkFountain())

  // Sparkling animated fountain water disc right in the middle!
  const uTime = { value: 0 }
  const water = new Mesh(
    new PlaneGeometry(120, 120),
    new ShaderMaterial({
      uniforms: { uTime },
      transparent: true,
      vertexShader: `varying vec2 p; void main(){ p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `
        uniform float uTime; varying vec2 p;
        void main(){
          float r=length(p); if(r>1.) discard;
          float ring=sin(r*18.-uTime*6.)*.5+.5;
          vec3 col=mix(vec3(.08,.62,.92),vec3(.38,.92,1.),ring*.45+(1.-r)*.35);
          gl_FragColor=vec4(col,.92);
        }`,
    }),
  )
  water.rotation.x = -Math.PI / 2
  water.position.y = 9.2
  scene.add(water)

  const rope = tugRopeModel()
  rope.rotation.y = Math.PI / 2
  scene.add(rope)

  // Splashing water droplets when someone nears the fountain rim
  const splashMat = new MeshBasicMaterial({ color: '#c4f8ff', transparent: true, opacity: 0.78 })
  const splashes = Array.from({ length: 6 }, () => {
    const s = new Mesh(new SphereGeometry(5.5, 8, 6), splashMat)
    scene.add(s)
    return s
  })

  const mat = shadow()
  // Team 1 (Bottom +Z): Cat (0) & Seagull (1) — pulling toward +Z!
  // Team 2 (Top -Z): Frog (2) & Bunny (3) — pulling toward -Z!
  const cast = colors.map((_, id) => {
    const actor = athlete(id, -0.25)
    actor.body.scale.setScalar(0.92)
    const shade = new Mesh(new PlaneGeometry(50, 42), mat)
    shade.rotation.x = -Math.PI / 2
    shade.position.y = 0.8
    scene.add(actor.body, shade)
    return { ...actor, shade }
  })

  return (c: C, v: TugView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time
    uTime.value = t

    const shift = v.ropeZ * 0.78
    const strain = Math.sin(t * 24) * (1.2 + v.pullBurst * 2.4)
    rope.position.set(strain * 0.6, 26, shift)
    rope.rotation.x = Math.sin(t * 16) * 0.025

    // Position the 4 tuggers firmly gripping the rope on either side of the fountain!
    const offsets: [number, number, number][] = [
      [14, 92, Math.PI], // front of our team
      [-14, 148, Math.PI], // anchor of our team
      [-14, -92, 0], // front of rival team
      [14, -148, 0], // anchor of rival team
    ]
    const effort = Math.max(v.pullBurst, v.rivalBurst)
    cast.forEach((a, id) => {
      const slot = v.flip ? (id + 2) % 4 : id
      const [ox, oz, yaw] = offsets[slot]
      const z = oz + shift
      const inWater = Math.abs(z) < 58
      const lean = slot < 2 ? -0.26 - v.pullBurst * 0.25 : 0.26 + v.rivalBurst * 0.25
      a.body.position.set(ox, inWater ? -6 : 2, z)
      a.body.rotation.set(lean, yaw, 0)
      a.pose(t, 0.75 + effort * 0.3, 0, 0, clamp(effort, 0, 1), inWater ? 0.9 : 0, 0)
      a.shade.position.set(ox + 2, 0.8, z - 2)
      a.shade.visible = !inWater
    })

    // Fountain center sparkles
    splashes.forEach((s, i) => {
      const ph = (t * 1.4 + i / splashes.length) % 1
      const ang = (i * Math.PI * 2) / splashes.length + t * 0.8
      s.visible = !still
      s.position.set(Math.cos(ang) * (14 + ph * 34), 10 + Math.sin(ph * Math.PI) * (24 + (v.surgeNow ? 12 : 0)), Math.sin(ang) * (14 + ph * 34))
      s.scale.setScalar(Math.max(0.05, Math.sin(ph * Math.PI)))
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createTug> | undefined
export function drawTug(c: C, v: TugView) {
  draw ??= createTug()
  draw(c, v)
}
