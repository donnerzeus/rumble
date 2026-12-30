import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  ShaderMaterial,
} from 'three'
import { W, H, clamp, colors } from '../engine.ts'
import type { C } from '../art.ts'
import { athlete } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, skyTexture } from './stage.ts'

const cream = '#fff7df',
  ink = '#152442',
  gold = '#ffdc29',
  wood = '#b86832'

function pierDeck() {
  const m = new Model()
  // Warm wooden Bosphorus pier jutting out at the bottom
  m.box('#6b381e', 0, -6, 138, 360, 26, 98)
  m.box(wood, 0, 8, 138, 354, 4, 92)
  for (let x = -156; x <= 156; x += 26) m.box('#8f4c24', x, 10.5, 138, 2, 1, 90)
  // Mooring bollards
  for (const bx of [-148, -44, 44, 148]) {
    m.drum(ink, bx, 18, 96, 7, 8, 16, 10)
    m.oval(gold, bx, 27, 96, 7.5, 3, 7.5)
  }
  return m.mesh()
}

function sandalModel() {
  const m = new Model()
  // Small charming Turkish wooden rowboat (+3 pts, holds max 1!)
  m.oval('#d9422b', 0, 2, 0, 32, 12, 48)
  m.oval(cream, 0, 8, 0, 30, 5, 46)
  m.box(wood, 0, 10, 0, 42, 4, 12)
  m.box(gold, 0, 10, 22, 34, 4, 10)
  return m.mesh(0.85)
}

function motorModel() {
  const m = new Model()
  // Mid-size Bosphorus Dolmuş-Motoru (+2 pts, holds max 2!)
  m.oval('#1d96d6', 0, 4, 0, 42, 14, 62)
  m.oval(cream, 0, 12, 0, 40, 6, 60)
  m.box(cream, 0, 24, -18, 56, 20, 40)
  m.box('#1d96d6', 0, 36, -18, 60, 5, 44)
  m.box(ink, 0, 26, 2.5, 44, 10, 2)
  return m.mesh(0.85)
}

function vapurModel() {
  const m = new Model()
  // Big sturdy white Istanbul Vapur (+1 pt, always safe!)
  m.oval(cream, 0, 6, 0, 52, 16, 74)
  m.oval(ink, 0, 2, 0, 52, 7, 74)
  m.box(cream, 0, 26, -12, 76, 26, 86)
  m.box('#f29c2b', 0, 39, -12, 82, 4, 92)
  m.drum(gold, 0, 54, -24, 9, 10, 26, 14)
  m.drum(ink, 0, 68, -24, 9.5, 9.5, 7, 14)
  for (let i = -2; i <= 2; i++) m.box(ink, i * 14, 28, 32, 9, 9, 2)
  return m.mesh(0.85)
}

export type PierView = {
  time: number
  phase: 'pick' | 'switch' | 'sail'
  phaseProgress: number
  choices: number[] // 0=Sandal, 1=Motor, 2=Vapur, -1=unpicked
  sunk: boolean[]
  selected: number
}

function createPier() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1395e8'],
    [0.52, '#5ad8ff'],
    [1, '#dff9ff'],
  ])

  const camera = new PerspectiveCamera(42, W / H, 10, 2200)
  camera.position.set(0, 345, 565)
  camera.lookAt(0, 14, -8)

  // Sparkling animated Bosphorus shader sea
  const uTime = { value: 0 }
  const sea = new Mesh(
    new PlaneGeometry(2000, 2000),
    new ShaderMaterial({
      uniforms: { uTime },
      vertexShader: `varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `
      uniform float uTime; varying vec2 p;
      void main(){
        float a=sin(p.x*.04+uTime*1.6)+cos(p.y*.09+uTime*1.1);
        vec3 c=mix(vec3(.04,.46,.82),vec3(.08,.82,.92),1.-smoothstep(-260.,260.,p.y));
        c+=.035*a+vec3(.26,.22,.14)*smoothstep(1.65,1.8,a);
        gl_FragColor=vec4(c,1.);
      }`,
    }),
  )
  sea.rotation.x = -Math.PI / 2
  sea.position.y = -4
  scene.add(sea, pierDeck())

  // 3 Moored Boats: Left = Sandal (+3), Center = Motor (+2), Right = Vapur (+1)
  const boatX = [-98, 0, 98]
  const boats = [sandalModel(), motorModel(), vapurModel()].map((mesh, i) => {
    const g = new Group()
    g.add(mesh)
    g.position.set(boatX[i], 0, -24)
    const ring = new Mesh(new RingGeometry(38 + i * 6, 44 + i * 6, 36), new MeshBasicMaterial({ color: gold }))
    ring.rotation.x = -Math.PI / 2
    ring.position.set(boatX[i], 0.5, -24)
    scene.add(g, ring)
    return { g, ring, baseX: boatX[i] }
  })

  // 4 Racers standing on pier or boarding boats
  const cast = colors.map((_, id) => {
    const actor = athlete(id, -0.25)
    actor.body.scale.setScalar(0.84)
    scene.add(actor.body)
    return actor
  })

  return (c: C, v: PierView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time
    uTime.value = t

    // Update the 3 boats
    boats.forEach((b, i) => {
      b.ring.visible = i === v.selected && v.phase !== 'sail'
      if (v.phase === 'sail') {
        if (v.sunk[i]) {
          const sink = clamp(v.phaseProgress * 1.4, 0, 1)
          b.g.position.set(b.baseX, -sink * 46, -24)
          b.g.rotation.set(sink * 0.45, 0, sink * 0.72)
        } else {
          const sail = v.phaseProgress * 180
          b.g.position.set(b.baseX, Math.sin(t * 4 + i) * 2, -24 - sail)
          b.g.rotation.set(0, 0, Math.sin(t * 3 + i) * 0.05)
        }
      } else {
        b.g.position.set(b.baseX, Math.sin(t * 3 + i) * 2.5, -24)
        b.g.rotation.set(0, 0, Math.sin(t * 2.2 + i) * 0.06)
      }
    })

    // Position the 4 characters
    const counts = [0, 0, 0]
    cast.forEach((actor, id) => {
      const ch = v.choices[id]
      const showBoarded = v.phase !== 'pick' || id === 0
      if (showBoarded && ch >= 0) {
        const slot = counts[ch]++
        const bx = boatX[ch] + (slot - 0.5) * 22
        const boatY = boats[ch].g.position.y
        const boatZ = boats[ch].g.position.z
        const sunkHere = v.phase === 'sail' && v.sunk[ch]
        actor.body.position.set(bx, boatY + (sunkHere ? 10 : 18 + ch * 6), boatZ + 12)
        actor.pose(t, 0.2, 0, 0, 0, sunkHere ? 0.9 : 0, v.phase === 'sail' && !sunkHere ? Math.abs(Math.sin(t * 8 + id)) * 0.8 : 0)
      } else {
        // Waiting secretly on the pier!
        actor.body.position.set(-90 + id * 60, 12, 126)
        actor.pose(t, 0.15, Math.sin(t * 2 + id) * 0.12, 0, 0, 0, 0)
      }
    })

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createPier> | undefined
export function drawPier(c: C, v: PierView) {
  draw ??= createPier()
  draw(c, v)
}
