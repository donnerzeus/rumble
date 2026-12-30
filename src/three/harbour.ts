import {
  CanvasTexture,
  CircleGeometry,
  Group,
  Mesh,
  MeshLambertMaterial,
  PlaneGeometry,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
} from 'three'
import { random } from '../engine.ts'
import { Model } from './model.ts'

const tau = Math.PI * 2,
  paper = '#fff6da',
  navy = '#16305b',
  red = '#ff3426',
  saffron = '#ffba12'

function planks() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const c = canvas.getContext('2d')!,
    rng = random(572)
  c.fillStyle = '#aa4a24'
  c.fillRect(0, 0, 1024, 1024)
  c.lineCap = 'round'
  for (let row = 0; row < 13; row++) {
    const y = row * 80
    for (let x = -298 + (row % 2) * 177; x < 1024; x += 404) {
      c.fillStyle = ['#ffbb5e', '#ffcc77', '#ffb355', '#ffc368'][Math.floor(rng() * 4)]
      c.beginPath()
      c.roundRect(x, y, 400, 76, 7)
      c.fill()
      c.fillStyle = '#ffe291'
      c.fillRect(x + 5, y, 390, 5)
      c.fillStyle = '#c356212e'
      c.fillRect(x + 4, y + 68, 392, 8)
      for (let i = 0; i < 11; i++) {
        const a = x + 30 + rng() * 238,
          b = y + 10 + rng() * 51
        c.beginPath()
        c.moveTo(a, b)
        c.bezierCurveTo(a + 23, b - 6, a + 44, b + 4, a + 46 + rng() * 56, b)
        c.lineWidth = 2 + 3 * rng()
        c.strokeStyle = i % 2 ? '#ab52152a' : '#fff3ad57'
        c.stroke()
      }
      for (const dx of [15, 385])
        for (const dy of [17, 59]) {
          c.beginPath()
          c.arc(x + dx, y + dy, 4, 0, tau)
          c.fillStyle = '#aa5929'
          c.fill()
        }
    }
  }
  c.translate(512, 512)
  c.rotate(0.13)
  c.strokeStyle = '#fff6cbcf'
  c.lineWidth = 10
  for (const r of [145, 433]) {
    c.beginPath()
    c.arc(0, 0, r, 0, tau)
    c.stroke()
  }
  c.setLineDash([20, 22])
  c.lineWidth = 6
  c.beginPath()
  c.arc(0, 0, 412, 0, tau)
  c.stroke()
  c.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = (i * tau) / 10,
      r = i % 2 ? 57 : 115
    c.lineTo(Math.sin(a) * r, -Math.cos(a) * r)
  }
  c.closePath()
  c.fillStyle = '#fff6cad9'
  c.fill()
  const ao = c.createRadialGradient(0, 0, 435, 0, 0, 512)
  ao.addColorStop(0, '#ac351300')
  ao.addColorStop(1, '#792610a6')
  c.fillStyle = ao
  c.fillRect(-610, -610, 1220, 1220)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

export function raft() {
  const deck = new Group(),
    m = new Model()
  const floor = new Mesh(new CircleGeometry(159, 96), new MeshLambertMaterial({ map: planks() }))
  floor.rotation.x = -Math.PI / 2
  m.drum(navy, 0, -12, 0, 163, 159, 21, 96)
  m.hoop(saffron, 0, -14, 0, 161, 2)
  for (let i = 0; i < 24; i++) {
    const angle = (tau * i) / 24
    const rim = new TorusGeometry(157, 9, 12, 6, tau / 24 + 0.001)
    m.part(rim.rotateZ(angle).rotateX(-Math.PI / 2), i % 2 ? paper : red, 0, -5, 0)
    if (i % 3 === 0) {
      for (const da of [-0.016, 0.016]) {
        const rope = new TorusGeometry(10, 2.3, 6, 18)
        m.part(
          rope.rotateY(angle + da),
          '#f5bb61',
          Math.cos(angle + da) * 157,
          -5,
          -Math.sin(angle + da) * 157,
        )
      }
    }
  }
  deck.add(floor, m.mesh())
  return deck
}

export function waterfront() {
  const m = new Model(),
    rng = random(62)
  const roofs = ['#f34a31', '#d44328', '#db5436', '#2388a3']
  const paints = ['#fff0c6', '#ffd28c', '#fc8365', '#72ddcf', '#ffbb46']
  m.box('#768599', 0, -13, -381, 800, 16, 138)
  m.box('#ffe0ac', 0, -3, -381, 800, 6, 138)
  m.box('#e49c72', 0, -7, -311, 800, 3, 3)
  for (let i = -8; i <= 8; i++) {
    const x = 43 * i,
      h = 25 + Math.floor(rng() * 3) * 13,
      z = -358 - rng() * 25
    const roof = roofs[Math.floor(rng() * roofs.length)]
    m.box(paints[Math.floor(rng() * paints.length)], x, h / 2, z, 40, h, 44)
    m.box(paper, x, h, z, 43, 3, 47)
    m.box(roof, x, h + 2, z, 44, 3, 48)
    for (let j = 0; j < 5; j++) m.box(roof, x, h + 4 + j * 2, z, 42 - j * 4, 3, 44 - j * 6)
    m.box(paper, x + 12, h + 11, z, 6, 13, 7)
    for (let y = 9; y < h - 4; y += 14)
      for (const d of [-12, 0, 12]) {
        m.box(navy, x + d, y, z + 22, 6, 8, 1)
        m.box(paper, x + d, y - 4, z + 23, 8, 1.6, 2)
      }
    for (let j = 0; j < 7; j++) {
      m.box(j % 2 ? paper : red, x - 15 + 5 * j, 12, z + 26, 5, 3, 12)
    }
    m.drum('#5a4547', x, -4, -312, 4, 4, 12, 10)
    if (i % 2 === 0) {
      m.drum('#673d30', x + 15, 6, -323, 2, 2, 14, 7)
      m.oval('#219457', x + 15, 20, -323, 9, 16, 10)
      m.oval('#74bb2d', x + 13, 27, -322, 7, 11, 8)
    }
  }
  // Galata, with a stone balcony and a ring of arched windows.
  const x = -131,
    z = -342
  m.drum('#f2bf87', x, 30, z, 20, 23, 70)
  for (let j = 0; j < 3; j++) m.box(navy, x, 12 + j * 14, z + 22, 4, 8, 1)
  m.drum('#b87552', x, 54, z, 26, 21, 8)
  m.drum(paper, x, 60, z, 26, 26, 5)
  m.drum('#ffde97', x, 70, z, 22, 22, 16)
  for (let i = 0; i < 14; i++) {
    const a = (tau * i) / 14
    m.box(navy, x + 22 * Math.sin(a), 70, z + 22 * Math.cos(a), 4, 9, 1, a)
  }
  m.drum(navy, x, 79, z, 26, 26, 4)
  m.drum('#21739a', x, 98, z, 1, 26, 37)
  m.drum(saffron, x, 118, z, 1, 2, 9)
  return m.mesh()
}

function ferry() {
  const m = new Model()
  m.oval(paper, 0, 4, 0, 49, 10, 16)
  m.oval(navy, 0, 2, 0, 49, 5, 16.4)
  m.box(paper, 0, 12, 0, 71, 12, 25)
  m.box('#f49e31', 0, 18, 0, 80, 2.2, 28)
  m.box(paper, 5, 22, 0, 52, 7, 21)
  for (let i = 0; i < 10; i++) {
    m.box(navy, -31 + 7 * i, 13, 12.6, 4.5, 5, 1)
    if (i < 7) m.box(navy, -15 + 7 * i, 22, 10.6, 5, 4, 1)
  }
  m.box(paper, 4, 26, 0, 58, 1.7, 24)
  m.drum(saffron, -5, 32, 0, 5, 6, 12)
  m.drum(navy, -5, 38, 0, 5.8, 5.8, 4)
  m.drum(navy, 22, 34, 0, 0.6, 0.8, 16)
  m.box(red, 17, 40, 0, 10, 6, 1)
  m.oval(paper, 18, 40, 1, 1.7, 1.7, 0.5)
  m.oval(red, 17.3, 40, 1.3, 1.4, 1.4, 0.5)
  for (let i = 0; i < 3; i++) {
    m.oval('#c0ffff', -34 - 8 * i, 0, 9 + 4 * i, 36 - 6 * i, 1.2, 3)
  }
  return m.mesh()
}

export function harbour() {
  const group = new Group(),
    boat = ferry()
  const time = { value: 0 },
    radius = { value: 164 }
  const sea = new Mesh(
    new PlaneGeometry(1800, 1800),
    new ShaderMaterial({
      uniforms: { time, radius },
      vertexShader: `
      varying vec2 p;
      void main() {
        vec4 world=modelMatrix*vec4(position,1.);
        p=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
      fragmentShader: `
      uniform float time, radius;
      varying vec2 p;
      void main() {
        float d=length(p);
        float a=sin(p.x*.051+time*1.4)+cos(p.y*.123+time*.93);
        float b=sin(p.x*.031+p.y*.133+time*1.2)+cos(p.x*.071-p.y*.17-time*1.6);
        vec3 c=mix(vec3(.03,.34,.71),vec3(.04,.86,.88),1.-smoothstep(-280.,370.,p.y));
        c+=.033*(a+b);
        c+=vec3(.025,.085,.08)*smoothstep(.65,.74,a-b);
        c+=vec3(.31,.23,.14)*smoothstep(2.77,2.85,a+b);
        c+=vec3(.60,.52,.31)*smoothstep(3.22,3.31,a+b);
        float foam=d-radius+3.*a+2.*b;
        c=mix(c,vec3(.83,1.,.97),.9*(1.-smoothstep(1.,2.,abs(foam-8.))));
        c=mix(c,vec3(.11,.82,.95),.5*(1.-smoothstep(.8,1.5,abs(foam-19.))));
        c=mix(c,vec3(.02,.23,.47),.68*(1.-smoothstep(radius-5.,radius+13.,length(p-vec2(7.,4.)))));
        c=mix(c,vec3(.04,.33,.51),.64*(1.-smoothstep(-289.,-273.,p.y+a*2.)));
        gl_FragColor=vec4(c,1.);
      }`,
    }),
  )
  sea.rotation.x = -Math.PI / 2
  sea.position.y = -19
  const shore = waterfront()
  shore.scale.y = 0.8
  shore.position.z = 22
  const hill = new Model()
  hill.box('#86bb5a', 0, -9, -530, 800, 11, 279)
  for (let i = -6; i < 7; i++) {
    hill.oval(i % 2 ? '#508b44' : '#58bb63', i * 38, 7, -385, 28, 20, 28)
  }
  // Distant Bosphorus bridge towers & suspension cables behind the coastal skyline
  for (const bx of [-165, 165]) {
    hill.box('#e6eff4', bx, 72, -520, 12, 164, 12)
    hill.box(paper, bx, 122, -520, 24, 5, 12)
    hill.box(red, bx, 156, -520, 6, 6, 6)
  }
  hill.box('#dbe9f0', 0, 22, -520, 560, 7, 8)
  hill.stroke(paper, 2.2, [-165, 142, -520], [-82, 72, -520], [0, 48, -520], [82, 72, -520], [165, 142, -520])
  group.add(sea, shore, boat, hill.mesh())

  // Little colorful wooden Turkish fishing boat (taka) rocking near the right harbour
  const takaModel = new Model()
  takaModel.oval('#156db0', 0, 2, 0, 24, 7, 11)
  takaModel.oval(paper, 0, 5.5, 0, 23, 3.5, 10)
  takaModel.box(red, 0, 7.5, 0, 32, 2.5, 14)
  takaModel.box(paper, 4, 13, 0, 12, 9, 10)
  takaModel.box(saffron, 4, 18, 0, 14, 2.2, 11)
  const taka = takaModel.mesh()
  taka.position.set(175, -18, -218)
  taka.rotation.y = 0.42
  group.add(taka)
  const floats = [
    [-169, -172],
    [173, -145],
    [-129, 211],
    [114, 228],
  ].map(([x, z]) => {
    const m = new Model()
    m.hoop('#8afaf9', 0, 0, 0, 15, 1)
    m.drum(red, 0, 3, 0, 10, 11, 10)
    m.drum(paper, 0, 9, 0, 8, 10, 5)
    m.drum(red, 0, 15, 0, 4, 8, 7)
    m.oval(saffron, 0, 19, 0, 3, 3, 3)
    const buoy = m.mesh()
    buoy.position.set(x, -19, z)
    group.add(buoy)
    return buoy
  })

  // Chimney smoke puffs drifting from the vapur funnel + a circling harbour seagull
  const smokeMat = new MeshLambertMaterial({ color: '#ffffff', transparent: true, opacity: 0.72 })
  const smokeGeo = new SphereGeometry(6, 10, 8)
  const puffs = [0, 1, 2].map(() => {
    const p = new Mesh(smokeGeo, smokeMat)
    group.add(p)
    return p
  })
  const gull = new Group()
  const gm = new Model()
  gm.oval(paper, 0, 0, 0, 9, 4, 4)
  gm.oval(saffron, 10, -0.5, 0, 4, 2, 2)
  gull.add(gm.mesh())
  const wings = [-1, 1].map((s) => {
    const wm = new Model()
    wm.box(paper, 0, 0, s * 8, 5, 1.4, 16)
    wm.box('#b7d3eb', -1, 0, s * 15, 4, 1.2, 5)
    const wing = wm.mesh()
    gull.add(wing)
    return { s, wing }
  })
  group.add(gull)

  return {
    group,
    update(t: number, r: number) {
      radius.value = r
      time.value = t
      boat.position.set(-78 + 11 * t, -18 + Math.sin(t * 3), -232)
      boat.rotation.z = 0.038 * Math.sin(t * 2)
      boat.rotation.y = -0.14
      taka.position.y = -18 + Math.sin(t * 2.6 + 1.2) * 1.8
      taka.rotation.z = 0.07 * Math.sin(t * 2.2 + 0.7)
      taka.rotation.x = 0.04 * Math.cos(t * 1.8)
      puffs.forEach((p, i) => {
        const ph = (t * 0.65 + i / 3) % 1
        p.position.set(boat.position.x - 5 - ph * 26, 22 + ph * 24, boat.position.z - ph * 6)
        p.scale.setScalar(0.55 + Math.sin(ph * Math.PI) * 1.15)
      })
      const ga = t * 0.52
      gull.position.set(Math.cos(ga) * 168, 92 + Math.sin(t * 1.9) * 10, -140 + Math.sin(ga) * 72)
      gull.rotation.y = -ga - Math.PI / 2
      wings.forEach(({ s, wing }) => {
        wing.rotation.x = s * Math.sin(t * 7.5) * 0.48
      })
      floats.forEach((b, i) => {
        b.rotation.z = 0.18 * Math.sin(t * 2 + i)
        b.position.y = -18 + Math.sin(t * 3 + i) * 2
      })
    },
  }
}
