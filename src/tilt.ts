import { clamp, type Input } from './engine.ts'

type MotionAPI = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> }
export function supportsTilt() {
  return window.isSecureContext && 'DeviceOrientationEvent' in window
}
export function tiltController(input: Input) {
  let reference: number | null = null,
    enabled = false
  function sample(event: DeviceOrientationEvent) {
    if (!enabled || event.gamma === null || !Number.isFinite(event.gamma)) return
    reference ??= event.gamma
    input.tilt = clamp((event.gamma - reference) / 20, -1, 1)
  }
  function stop() {
    window.removeEventListener('deviceorientation', sample)
    enabled = false
    reference = null
    input.tilt = null
  }
  async function start() {
    stop()
    if (!supportsTilt()) return false
    const orientation = window.DeviceOrientationEvent as MotionAPI
    const motion = window.DeviceMotionEvent as unknown as MotionAPI | undefined
    try {
      const api = motion?.requestPermission ? motion : orientation
      if (api.requestPermission && (await api.requestPermission()) !== 'granted') return false
    } catch {
      return false
    }
    enabled = true
    window.addEventListener('deviceorientation', sample)
    return true
  }
  return { start, stop }
}
