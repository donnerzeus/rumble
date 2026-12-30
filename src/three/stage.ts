import {
  ACESFilmicToneMapping,
  CanvasTexture,
  DirectionalLight,
  HemisphereLight,
  MeshBasicMaterial,
  PCFSoftShadowMap,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
  type Camera,
} from 'three'
import { W, H } from '../engine.ts'
import type { C } from '../art.ts'

let renderer: WebGLRenderer
export const reduced = matchMedia('(prefers-reduced-motion: reduce)')

export function init() {
  if (renderer) return true
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { antialias: true, alpha: false })
  if (!context) return false
  renderer = new WebGLRenderer({ canvas, context, antialias: true })
  renderer.setSize(W * 2, H * 2, false)
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.04
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFSoftShadowMap
  canvas.className = 'arena'
  canvas.setAttribute('aria-hidden', 'true')
  return true
}

export function render(c: C, scene: Scene, camera: Camera) {
  const surface = renderer.domElement
  if (surface.nextSibling !== c.canvas) c.canvas.before(surface)
  const offset = c.getTransform()
  surface.style.transform =
    offset.e || offset.f ? 'translate(' + offset.e / 2 + 'px,' + offset.f / 2 + 'px)' : ''
  renderer.render(scene, camera)
}

export function skyTexture(stops: [number, string][]) {
  const canvas = document.createElement('canvas')
  canvas.width = 4
  canvas.height = 256
  const c = canvas.getContext('2d')!
  const g = c.createLinearGradient(0, 0, 0, 256)
  for (const [pos, col] of stops) g.addColorStop(pos, col)
  c.fillStyle = g
  c.fillRect(0, 0, 4, 256)
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  return tex
}

export function daylight() {
  const scene = new Scene()
  const light = new DirectionalLight(0xfff1d6, 2.25)
  const rim = new DirectionalLight(0xffeeb5, 1.45)
  light.position.set(-220, 480, 320)
  rim.position.set(160, 220, -380)
  scene.add(light, rim, new HemisphereLight(0xfffaff, 0xb8b8ff, 1.72))
  return scene
}

export function shadow() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 96
  const c = canvas.getContext('2d')!
  const gradient = c.createRadialGradient(48, 48, 1, 48, 48, 48)
  gradient.addColorStop(0, '#2e0d24b8')
  gradient.addColorStop(0.48, '#45122084')
  gradient.addColorStop(1, '#77230000')
  c.fillStyle = gradient
  c.fillRect(0, 0, 96, 96)
  return new MeshBasicMaterial({ map: new CanvasTexture(canvas), transparent: true, depthWrite: false })
}
