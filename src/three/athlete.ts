import { Group } from 'three'
import { clamp } from '../engine.ts'
import { Model } from './model.ts'

const white = '#fffaf1',
  dark = '#21162c',
  peach = '#ff8084',
  orange = '#ff9b12',
  stripe = '#90341a'
const jersey = ['#f32227', '#0871f0', '#22b14f', '#ff3f99']
const coat = [orange, white, '#85dd28', white]
const sides = [-1, 1]

function portrait(id: number) {
  const m = new Model(),
    fur = coat[id],
    band = id === 2 ? white : jersey[id]
  m.oval(fur, 0, 0, 0, 23, 19, 18)
  if (id === 0) {
    for (const s of sides) {
      m.drum(orange, 16 * s, 15, -1, 1.6, 10, 21, 12, -s * 0.26)
      m.oval('#f0603c', s * 16.5, 16, 3, 4.8, 7, 3, -s * 0.28)
      for (let n = 0; n < 2; n++) m.oval(stripe, s * 19, 1 - n * 5, 8, 4.5, 1.5, 2, -s * 0.28)
      m.oval(stripe, s * 5.5, 7.5, 16.1, 1.5, 3, 1, -s * 0.31)
    }
    m.oval(stripe, 0, 7, 16.6, 1.7, 4, 1)
  } else if (id === 1) {
    m.oval(white, 4, 16, -4, 5, 10, 5, -0.9)
    m.oval(white, -4, 16, -4, 4, 8, 4, -0.7)
    for (const s of sides) m.oval('#abcdee', s * 19, -3, 1, 6, 5, 7, s * 0.5)
  } else if (id === 3) {
    for (const s of sides) {
      m.oval(white, 12 * s, 22, -2, 6.7, s === 1 ? 17 : 20, 5, -s * 0.23)
      m.oval('#ff8cad', 12.6 * s, 23, 1.3, 3.6, s === 1 ? 13 : 15, 2, -s * 0.23)
    }
  }
  m.hoop(band, 0, 11, 0, 18.8, 3.5, 0.79)
  m.hoop(band, 0, 13.4, 0, 17, 1.65, 0.81)
  m.oval(band, -20, 10, -4, 5, 5, 5)
  m.oval(band, -26, 13, -7, 10, 3.2, 3.3, -0.43)
  m.oval(band, -26, 8, -8, 8, 3, 3, 0.18)
  if (id === 2) {
    for (const s of sides) {
      m.oval(fur, 11 * s, 9, 10, 11, 12, 10)
      m.oval(white, 10.5 * s, 10, 14, 8.3, 9, 7.6)
      m.oval(dark, 9.8 * s, 10, 20, 4.1, 5.7, 2.7)
      m.oval(white, 9.8 * s - 1.2, 12, 22.6, 1.4, 1.7, 0.8)
    }
    m.oval('#dfff91', 0, -8, 9, 18, 10, 9)
    m.stroke(dark, 1.1, [-12, -4, 15.5], [-6, -7, 17.9], [3, -7.5, 18], [12, -4, 15.5])
  } else {
    for (const s of sides) {
      m.oval(dark, s * 8.8, 1.5, 16.4, 3.3, 5.4, 2.1, s * 0.08)
      m.oval(white, s * 8.8 - 1, 3.5, 18.4, 1.15, 1.35, 0.65)
      m.oval(dark, s * 9.6, 6.3, 15.6, 4.9, 1.15, 1.1, s * 0.28)
    }
    if (id === 1) {
      m.oval('#f88508', 0, -8, 17, 9, 4.4, 8)
      m.oval('#75262e', 0, -5, 18, 10, 2.5, 9)
      m.oval('#ffb80d', 0, -3, 18, 11, 4.5, 10)
      m.oval('#ffb80d', 0, -5, 25, 4.7, 4.5, 4)
    } else {
      m.oval(dark, 0, -9, 15, 7.5, 6.2, 3.4)
      m.oval('#ff6470', 0, -12, 17, 4.8, 2, 1.2)
      for (const s of sides) m.oval(id === 0 ? '#ffefc2' : white, 6 * s, -5.9, 15.1, 8.4, 5.7, 5.2)
      m.oval(id === 0 ? '#41212c' : peach, 0, -3.4, 20, 3.3, 2.35, 2)
      if (id === 0)
        for (const s of sides) {
          m.stroke(dark, 0.68, [12 * s, -5, 17], [18 * s, -4, 16], [24 * s, -3, 14])
          m.stroke(dark, 0.65, [12 * s, -7, 17], [19 * s, -8.5, 16], [22 * s, -10, 14])
        }
    }
  }
  if (id !== 0) for (const s of sides) m.oval(peach, 15 * s, -4, 13.4, 3, 1.8, 1.2)
  return m.mesh(0.95)
}

export function leaderCrown() {
  const m = new Model()
  m.drum('#ffcf18', 0, 0, 0, 11.5, 9.5, 7, 16)
  m.hoop('#ffa608', 0, -2.5, 0, 9.6, 1.3)
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5
    const x = Math.sin(a) * 10
    const z = Math.cos(a) * 10
    m.drum('#ffdc29', x, 6, z, 0.8, 3.6, 8, 8)
    m.oval(i % 2 ? '#ff3c30' : '#4ce8ff', x, 10.5, z, 2.3, 2.3, 2.3)
  }
  return m.mesh(0.7)
}

export function athlete(id: number, gaze = -0.66) {
  const body = new Group(),
    head = portrait(id),
    shirt = jersey[id]
  const m = new Model()
  m.oval(shirt, 0, 18, 0, 13, 14, 11)
  m.hoop(white, 0, 11, 0, 10.5, 1.2, 0.9)
  m.oval(white, 0, 18, 10.5, 4.5, 4.5, 1.1)
  m.oval('#ffb300', 0, 18, 11.4, 3.1, 3.1, 1)
  if (id === 0) {
    m.stroke(orange, 3.8, [0, 12, -6], [12, 10, -14], [22, 13, -14], [25, 25, -11])
    m.oval(stripe, 25, 25, -11, 3.9, 5, 3.9)
    m.oval(stripe, 23.5, 17, -13, 4, 2.6, 4, -0.38)
  } else if (id === 3) m.oval(white, 0, 10, -10, 6, 6, 6)
  body.add(m.mesh(0.9), head)
  const limbs = sides.map((s) => {
    m.oval(shirt, 2 * s, -2, 0, 5.6, 7, 6, s * 0.52)
    m.oval(coat[id], 5 * s, -6, 2, 5, 6, 5, s * 0.42)
    m.oval(white, s * 7, -8, 5, 6.5, 6.8, 7)
    m.oval(white, s * 4, -7, 10, 3.3, 3.3, 3.3)
    const arm = m.mesh(0.75)
    arm.position.set(s * 10, 22, 0)
    m.oval(shirt, 0, -1, 0, 5.5, 5.5, 5.5)
    m.oval(id === 1 ? '#ffaa0b' : white, 0, -5.5, 3, 6.8, 5, 9)
    m.oval(id === 1 ? '#d96c05' : shirt, 0, -8, 3, 6.8, 2.6, 9)
    const shoe = m.mesh(0.75)
    shoe.position.set(7.7 * s, 10, 0)
    body.add(arm, shoe)
    return { s, arm, shoe }
  })
  // Orbiting cartoon dizzy stars above head when stunned!
  const dizzy = new Group()
  const dm = new Model()
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3
    dm.oval('#ffdf24', Math.cos(a) * 18, 0, Math.sin(a) * 18, 4.6, 4.6, 2.6)
    dm.oval('#fff9c4', Math.cos(a) * 18, 0, Math.sin(a) * 18, 2.4, 2.4, 3.4)
  }
  dizzy.add(dm.mesh())
  dizzy.position.set(0, 68, 0)
  dizzy.visible = false
  body.add(dizzy)
  function pose(
    t: number,
    speed: number,
    lean: number,
    charge: number,
    dash: number,
    stun: number,
    jump: number,
  ) {
    const step = Math.sin(t * 20 + id) * speed
    const bounce = Math.abs(step) * 3.4 + Math.sin(t * 5.2 + id) * 0.9
    const stretch = 1 + 0.1 * jump - 0.18 * charge + 0.06 * dash
    const squash = 1 + 0.11 * charge - 0.05 * jump
    body.scale.set(squash, stretch, squash)
    body.rotation.set(0.2 * dash - 0.17 * jump, lean * 0.65, -lean * 0.18 + stun * Math.sin(t * 34) * 0.34)
    head.position.set(0, 41 + bounce - charge * 2.4, 2 + dash * 5)
    head.rotation.set(
      gaze + 0.2 * charge + 0.16 * dash - 0.16 * jump,
      lean * 0.19,
      Math.sin(t * 4.5 + id) * 0.05 - step * 0.06,
    )
    dizzy.visible = stun > 0.08
    if (dizzy.visible) {
      dizzy.position.y = 67 + bounce
      dizzy.rotation.y = t * 11
      dizzy.scale.setScalar(clamp(stun * 1.4, 0.3, 1.15))
    }
    for (const { s, arm, shoe } of limbs) {
      arm.rotation.x = s * step * 0.92 - 0.14 - 1.15 * dash
      arm.rotation.z = s * (0.18 + Math.cos(t * 6) * 0.11 + 1.65 * jump + stun * 1.2 + 0.32 * charge)
      shoe.rotation.x = s * step * 0.92 + 0.38 * dash + s * jump * 0.88
      shoe.position.y = 10 + clamp(s * step, 0, 1) * 4.4
    }
  }
  return { body, pose }
}
