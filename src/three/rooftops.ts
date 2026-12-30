import { Group, Mesh, OrthographicCamera, PlaneGeometry, Fog } from 'three'
import { colors, H, W } from '../engine.ts'
import type { C } from '../art.ts'
import { Model } from './model.ts'
import { daylight, reduced, render, shadow, skyTexture } from './stage.ts'
import { athlete, leaderCrown } from './athlete.ts'
import { waterfront } from './harbour.ts'

type House = { x: number; y: number; w: number; tent: boolean; crash: number }
type Runner = { id: number; x: number; y: number; hold: number; jump: number; fall: number }
const white = '#fffbe9',
  berry = '#ee3426',
  ink = '#153558'
const angle = 0.29
const elevation = (y: number) => (H / 2 - y) / Math.cos(angle)

function house(style: number) {
  const m = new Model(),
    tent = style === 2
  const wall = ['#ffc45c', '#ff8553', '#38beba', '#ffdf90'][style]
  m.box(wall, 0, -223, -45, 103, 402, 124)
  for (let j = 0; j < 5; j++) {
    const y = -57 - j * 76
    m.box('#e4915d', 0, y - 32, -42, 106, 4, 124)
    for (const x of [-24, 24]) {
      m.box(white, x, y, 18, 32, 47, 6)
      m.box(ink, x, y, 21, 26, 42, 1)
      m.box('#2876a3', x, y - 4, 21.5, 24, 32, 1)
      m.box(white, x, y, 23, 2, 42, 2)
      m.box(white, x, y + 4, 23, 27, 2, 2)
      m.box(white, x, y - 23, 22, 37, 5, 12)
      if ((j + style) % 3 === 1) {
        m.box('#c33e24', x, y - 17, 26, 32, 9, 10)
        for (const k of [-10, 0, 10]) {
          m.oval('#119b55', x + k, y - 10, 27, 7, 5, 5)
          m.oval(k ? berry : '#ffe63d', x + k, y - 6, 32, 3.5, 3.5, 3)
        }
      }
    }
    if (j % 3 === 1) {
      m.box(ink, 0, y - 9, 36, 98, 3, 3)
      for (let x = -45; x <= 45; x += 9) m.box(ink, x, y - 17, 36, 2, 18, 2)
      m.box(white, 0, y - 28, 27, 102, 5, 26)
    }
  }
  m.box('#803831', 0, -21, -44, 110, 7, 132)
  const base = m.mesh()
  m.box(tent ? ink : '#aa3920', 0, -10, -45, 112, 15, 136)
  for (let j = 0; j < 8; j++) {
    const x = -49 + 14 * j,
      color = tent ? (j % 2 ? white : berry) : j % 2 ? '#ef4121' : '#ff6731'
    m.box(color, x, -4, -45, 14, 8, 137)
    if (tent) m.oval(color, x, -10, 25, 7.3, 11, 4)
    else {
      m.stroke('#ff953b', 2.6, [x - 6, -1, -114], [x - 6, -1, 24])
      m.oval(color, x, -7, 24, 7.2, 7, 4)
      m.oval('#ab3321', x, -7, 27, 4.6, 4.3, 1.5)
    }
  }
  const roof = m.mesh()
  const group = new Group()
  group.add(base, roof)
  return { group, roof }
}

function panorama() {
  const m = new Model()
  for (let j = -3; j < 5; j++) {
    const x = j * 134,
      y = 25 + Math.sin(j * 19) * 60
    m.oval(white, x, y, -490, 58, 10, 15)
    m.oval(white, x - 22, y + 10, -490, 20, 20, 12)
    m.oval(white, x + 9, y + 12, -490, 23, 26, 16)
  }
  // The bridge spans the far side of the strait.
  for (let i = 0; i < 5; i++) {
    const x = i * 62 - 120,
      y = 2 + Math.cos(i * 4) * 35
    m.stroke(
      '#326999',
      1.7,
      [x - 11, y + 3, -523],
      [x - 4, y + 3, -523],
      [x, y, -523],
      [x + 4, y + 4, -523],
      [x + 11, y + 5, -523],
    )
  }
  const clouds = m.mesh()
  const z = -396
  m.box('#2889b9', 0, -130, z, 830, 9, 4)
  m.box(white, 0, -126, z, 830, 3, 6)
  for (let i = -2; i <= 2; i++) {
    const x = 198 * i + 60
    m.box('#e5ecea', x, -82, z, 11, 165, 14)
    m.box(white, x, -16, z, 23, 5, 14)
    m.box('#e43a29', x, 2, z, 6, 6, 6)
    for (let j = 0; j < 18; j++) {
      const k = j / 18,
        h = 108 - 78 * 4 * k * (1 - k)
      m.box(white, x + 11 * j, -126 + h / 2, z, 1.6, h, 2)
    }
    m.stroke(
      white,
      2,
      [x, -18, z],
      [x + 49.5, -76.5, z],
      [x + 99, -96, z],
      [x + 148.5, -76.5, z],
      [x + 198, -18, z],
    )
  }
  m.box('#26ace0', 0, -260, -382, 890, 207, 45)
  for (let j = 0; j < 65; j++)
    m.box('#82e9e6', ((j * 61) % 737) - 369, -162 - ((j * 7) % 67), -359, 17 + ((j * 23) % 35), 2, 3)
  const far = m.mesh()
  const lane = waterfront()
  lane.scale.setScalar(1.33)
  lane.position.set(0, -241, 245)
  const near = new Group()
  near.add(lane)
  for (let i = -7; i <= 7; i++) m.box(i % 2 ? '#5682a1' : '#756785', i * 58, -387, -168, 58, 303, 48)
  near.add(m.mesh())
  return { near, far, clouds }
}

function createRoofs() {
  const scene = daylight()
  scene.background = skyTexture([
    [0, '#1fa5ef'],
    [0.54, '#6de0ff'],
    [1, '#fff1cf'],
  ])
  scene.fog = new Fog(0xffefd5, 895, 1490)
  const camera = new OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 1, 2000)
  camera.position.set(0, 800 * Math.sin(angle), 800 * Math.cos(angle))
  camera.lookAt(0, 0, 0)
  const { near, far, clouds } = panorama()
  scene.add(near, far, clouds)
  const blocks = colors.map((_, i) => house(i))
  const pad = new Model()
  pad.box('#ffc40a', 0, 0.6, -42, 34, 2, 127)
  for (const dx of [-17, 17]) pad.box(white, dx, 1, -42, 2, 2, 127)
  const padTemplate = pad.mesh()
  const bonus = blocks.map(() => padTemplate.clone())
  // Ripped striped awning shreds burst outward when a tente tears!
  const shredModel = new Model()
  shredModel.box(berry, 0, 0, 0, 18, 5, 22)
  shredModel.box(white, 14, 0, 0, 14, 5, 22)
  const shredTemplate = shredModel.mesh()
  const shreds = Array.from({ length: 4 }, () => {
    const sh = shredTemplate.clone()
    sh.visible = false
    scene.add(sh)
    return sh
  })
  // Rising chimney smoke puffs drifting gently from foreground roofs
  const chimney = new Model()
  chimney.oval('#ffffff', 0, 0, 0, 7, 6, 7)
  const smokeTemplate = chimney.mesh()
  const smokes = blocks.map(() => {
    const s = smokeTemplate.clone()
    scene.add(s)
    return s
  })
  // Gliding white Istanbul seagulls sweeping across the sunny Bosphorus sky!
  const gullBirds = Array.from({ length: 3 }, (_, i) => {
    const g = new Group()
    const body = new Model()
    body.oval(white, 0, 0, 0, 8, 4.5, 4)
    body.oval('#ffb512', 9, 0, 0, 3.5, 2, 2)
    g.add(body.mesh())
    const wings = [-1, 1].map((s) => {
      const wm = new Model()
      wm.box(white, 0, 0, s * 8, 6, 1.8, 16)
      const w = wm.mesh()
      g.add(w)
      return { s, w }
    })
    g.position.set(-160 + i * 150, 148 + i * 24, -220 - i * 35)
    scene.add(g)
    return { g, wings, i }
  })
  const shadowMat = shadow()
  const cast = colors.map((_, i) => {
    const actor = athlete(i, -0.23)
    const crown = leaderCrown()
    crown.position.set(0, 67, 0)
    crown.visible = false
    actor.body.add(crown)
    const shade = new Mesh(new PlaneGeometry(49, 40), shadowMat)
    shade.rotation.x = -Math.PI / 2
    scene.add(actor.body, shade, blocks[i].group, bonus[i])
    return { ...actor, shade, crown }
  })
  return (c: C, roofs: House[], runners: Runner[], cam: number, t: number, leader = -1) => {
    const still = reduced.matches
    clouds.position.x = still ? 0 : -t * 2
    gullBirds.forEach(({ g, wings, i }) => {
      g.position.x = -230 + (((t * (38 + i * 10) + i * 170) % 480))
      g.position.y = 148 + i * 22 + Math.sin(t * 2.5 + i * 2) * 8
      wings.forEach(({ s, w }) => {
        w.rotation.x = s * (still ? 0.2 : Math.sin(t * 9 + i * 1.7) * 0.55)
      })
    })
    near.position.x = -cam * 0.048
    far.position.x = -cam * 0.021
    for (const [i, block] of blocks.entries()) {
      block.group.visible = false
      bonus[i].visible = false
      smokes[i].visible = false
    }
    for (const sh of shreds) sh.visible = false
    roofs.forEach((a, i) => {
      const x = a.x - cam
      if (x < -78 || x > W + 78) return
      const j = i % 4,
        b = blocks[j]
      b.group.visible = true
      b.group.position.set(x - W / 2, elevation(a.y), 0)
      b.group.scale.x = a.w / 112
      const torn = a.crash > t
      b.roof.visible = bonus[j].visible = !torn
      if (torn) {
        const prog = 1 - (a.crash - t) / 0.84
        shreds.forEach((sh, si) => {
          const dir = si % 2 ? 1 : -1
          sh.visible = true
          sh.position.set(
            b.group.position.x + dir * (18 + prog * (42 + si * 14)),
            b.group.position.y - prog * prog * 95 + prog * 28,
            -20 - si * 18,
          )
          sh.rotation.set(prog * 5 * dir, prog * 3, prog * 7 * dir)
        })
      }
      bonus[j].position.copy(b.group.position)
      bonus[j].scale.set(1 + (still ? 0 : Math.sin(t * 5 + i) * 0.045), 1, 1)
      const sm = smokes[j]
      sm.visible = !still && !a.tent
      if (sm.visible) {
        const ph = (t * 0.55 + i * 0.37) % 1
        sm.position.set(b.group.position.x + 24 - ph * 14, b.group.position.y + 8 + ph * 46, -86)
        sm.scale.setScalar(Math.max(0.01, Math.sin(ph * Math.PI) * (0.7 + ph * 0.7)))
      }
    })
    for (const p of runners) {
      const { body, shade, pose, crown } = cast[p.id]
      const z = -p.id * 27
      body.position.set(p.x - cam - W / 2, elevation(p.y), z)
      body.visible = body.position.x > -240 && body.position.x < 240
      const flight = Math.sin(Math.PI * p.jump)
      pose(still ? 0 : t, flight, 0.84, p.hold / 0.79, 0, 0, p.fall ? 1 : flight)
      if (p.fall) body.rotation.z = (p.fall - 0.82) * 9
      body.rotation.y += 0.27
      crown.visible = p.id === leader && !p.fall
      if (crown.visible) {
        crown.rotation.y = (still ? 0 : t) * 2.5
        crown.position.y = 67 + Math.sin((still ? 0 : t) * 6) * 2
      }
      shade.visible = body.visible && !p.jump && !p.fall
      shade.position.copy(body.position)
      shade.position.y += 2.5
    }
    render(c, scene, camera)
  }
}
let draw: ReturnType<typeof createRoofs> | undefined
export function drawRoofs(...args: Parameters<ReturnType<typeof createRoofs>>) {
  draw ??= createRoofs()
  draw(...args)
}
