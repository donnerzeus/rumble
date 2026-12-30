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
import { athlete, leaderCrown } from './athlete.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, skyTexture } from './stage.ts'

const cream = '#fff7df',
  gold = '#ffdc29',
  red = '#ee3228',
  wood = '#c97e3e'

export const ROWS = 6
export const LANES = 4

function plankModel(state: 'unknown' | 'safe' | 'hint' | 'trap') {
  const m = new Model()
  const col =
    state === 'safe'
      ? '#48d66b'
      : state === 'hint'
        ? '#ffd942'
        : state === 'trap'
          ? '#ff4d3d'
          : wood
  m.box('#7a3f1e', 0, -4, 0, 62, 7, 50)
  m.box(col, 0, 1.5, 0, 58, 5, 46)
  m.box(state === 'safe' ? '#c8ffcf' : cream, 0, 4.4, 0, 46, 1.2, 34)
  return m.mesh(0.75)
}

function bridgeEnds() {
  const m = new Model()
  // Starting pier platform at bottom (+Z)
  m.box('#8c4c24', 0, -6, 214, 300, 16, 68)
  m.box('#d9904c', 0, 3, 214, 292, 4, 62)
  // Grand Golden Finish Pier & Victory Arch at top (-Z)!
  m.box('#8c4c24', 0, -6, -212, 310, 16, 86)
  m.box('#ffe699', 0, 3, -212, 302, 5, 78)
  for (const s of [-1, 1]) {
    m.drum(cream, s * 118, 52, -218, 10, 12, 104, 14)
    m.oval(gold, s * 118, 108, -218, 13, 13, 13)
    // Bridge suspension side ropes
    m.stroke(cream, 3, [s * 144, 18, 214], [s * 144, 22, 0], [s * 144, 28, -212])
  }
  m.stroke(gold, 6, [-118, 104, -218], [-60, 134, -218], [0, 142, -218], [60, 134, -218], [118, 104, -218])
  m.box(red, 0, 126, -216, 98, 22, 6)
  return m.mesh()
}

export type BridgePlank = { safe: boolean; revealed: boolean; hint: boolean; open: number }
export type BridgePlayer = { id: number; row: number; lane: number; y: number; hop: number; splash: number }

export type BridgeView = {
  time: number
  planks: BridgePlank[][]
  players: BridgePlayer[]
  leader: number
}

function createBridge() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1494eb'],
    [0.52, '#5ce0ff'],
    [1, '#dff9ff'],
  ])

  const camera = new PerspectiveCamera(41, W / H, 10, 2200)
  camera.position.set(0, 445, 515)
  camera.lookAt(0, 10, -28)

  // Sparkling animated Bosphorus sea beneath the trapdoor bridge!
  const uTime = { value: 0 }
  const sea = new Mesh(
    new PlaneGeometry(2200, 2200),
    new ShaderMaterial({
      uniforms: { uTime },
      vertexShader: `varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `
      uniform float uTime; varying vec2 p;
      void main(){
        float a=sin(p.x*.045+uTime*1.8)+cos(p.y*.08+uTime*1.3);
        vec3 c=mix(vec3(.04,.46,.82),vec3(.09,.82,.94),1.-smoothstep(-280.,280.,p.y));
        c+=.035*a+vec3(.24,.22,.16)*smoothstep(1.62,1.8,a);
        gl_FragColor=vec4(c,1.);
      }`,
    }),
  )
  sea.rotation.x = -Math.PI / 2
  sea.position.y = -48
  scene.add(sea, bridgeEnds())

  // 6 rows × 4 lanes of 3D hinged bridge planks!
  const laneX = [-102, -34, 34, 102]
  const rowZ = (r: number) => 152 - r * 60
  const grid = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: LANES }, (_, l) => {
      const g = new Group()
      g.position.set(laneX[l], 0, rowZ(r))
      const u = plankModel('unknown')
      const s = plankModel('safe')
      const h = plankModel('hint')
      const tr = plankModel('trap')
      g.add(u, s, h, tr)
      scene.add(g)
      return { g, u, s, h, tr }
    }),
  )

  const cast = colors.map((col, id) => {
    const actor = athlete(id, -0.35)
    actor.body.scale.setScalar(0.76)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const ring = new Mesh(new RingGeometry(17, 22, 24), new MeshBasicMaterial({ color: id ? col : gold }))
    ring.rotation.x = -Math.PI / 2
    scene.add(actor.body, ring)
    return { ...actor, crown, ring }
  })

  return (c: C, v: BridgeView) => {
    const still = reduced.matches
    const t = still ? 0 : v.time
    uTime.value = t

    for (let r = 0; r < ROWS; r++) {
      for (let l = 0; l < LANES; l++) {
        const pl = v.planks[r][l]
        const tile = grid[r][l]
        const showSafe = pl.revealed && pl.safe
        const showTrap = pl.revealed && !pl.safe
        const showHint = !pl.revealed && pl.hint
        tile.u.visible = !showSafe && !showTrap && !showHint
        tile.s.visible = showSafe
        tile.h.visible = showHint
        tile.tr.visible = showTrap
        // Trapdoors swing open downward dramatically in 3D!
        tile.g.rotation.x = pl.open * 1.45
        tile.g.position.y = -pl.open * 16
      }
    }

    for (const p of v.players) {
      const a = cast[p.id]
      const x = laneX[clamp(p.lane, 0, LANES - 1)] + (p.row < 0 ? (p.id - 1.5) * 14 : 0)
      const z = p.row < 0 ? 210 : p.row >= ROWS ? -206 : rowZ(p.row)
      const hopY = Math.sin(p.hop * Math.PI) * 34
      a.body.position.set(x, 5 + p.y + hopY, z)
      a.pose(t, p.hop > 0 ? 0.8 : 0.2, 0, 0, 0, p.splash > 0 ? 0.9 : 0, p.hop)
      a.crown.visible = p.id === v.leader
      if (a.crown.visible) a.crown.rotation.y = t * 2.5
      a.ring.position.set(x, 5.5, z)
      a.ring.visible = p.splash <= 0
    }

    render(c, scene, camera)
  }
}

let draw: ReturnType<typeof createBridge> | undefined
export function drawBridge(c: C, v: BridgeView) {
  draw ??= createBridge()
  draw(c, v)
}
