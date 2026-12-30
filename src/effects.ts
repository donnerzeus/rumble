import type { FX, Tone } from './engine.ts'
import { arc, box, cream, gold, pop, star, type C } from './art.ts'

let audio: AudioContext | undefined
export const sound = { enabled: true }

// Per-game signature procedural arcade grooves (100% offline Web Audio, zero external assets)
type Track = { lead: number[]; bass: number[]; bpm: number; wave: OscillatorType }
const tracks: Record<string, Track> = {
  duba: {
    lead: [523.25, 0, 659.25, 587.33, 659.25, 783.99, 0, 659.25, 587.33, 0, 659.25, 523.25, 440, 523.25, 587.33, 0],
    bass: [130.81, 0, 196, 0, 146.83, 0, 196, 0, 174.61, 0, 196, 0, 130.81, 164.81, 196, 0],
    bpm: 162,
    wave: 'triangle',
  },
  pazar: {
    // Playful Istanbul night-bazaar Hijaz scale groove
    lead: [587.33, 0, 622.25, 739.99, 783.99, 0, 739.99, 622.25, 587.33, 0, 440, 587.33, 622.25, 739.99, 587.33, 0],
    bass: [146.83, 0, 220, 0, 146.83, 0, 220, 0, 155.56, 0, 220, 0, 146.83, 185, 220, 0],
    bpm: 170,
    wave: 'sine',
  },
  roof: {
    lead: [659.25, 783.99, 0, 880, 783.99, 659.25, 587.33, 0, 523.25, 659.25, 783.99, 0, 880, 783.99, 659.25, 0],
    bass: [130.81, 0, 164.81, 0, 196, 0, 164.81, 0, 174.61, 0, 196, 0, 130.81, 0, 196, 0],
    bpm: 152,
    wave: 'triangle',
  },
  tea: {
    lead: [523.25, 0, 659.25, 0, 783.99, 659.25, 587.33, 0, 493.88, 0, 587.33, 0, 659.25, 587.33, 523.25, 0],
    bass: [130.81, 0, 196, 164.81, 146.83, 0, 196, 0, 123.47, 0, 196, 146.83, 130.81, 0, 196, 0],
    bpm: 176,
    wave: 'sine',
  },
  ball: {
    lead: [392, 0, 523.25, 523.25, 659.25, 0, 783.99, 0, 659.25, 587.33, 523.25, 0, 587.33, 659.25, 523.25, 0],
    bass: [130.81, 130.81, 0, 196, 130.81, 0, 196, 0, 174.61, 174.61, 0, 196, 130.81, 0, 196, 0],
    bpm: 158,
    wave: 'triangle',
  },
  race: {
    lead: [523.25, 587.33, 659.25, 0, 783.99, 659.25, 783.99, 880, 783.99, 659.25, 587.33, 659.25, 523.25, 0, 783.99, 0],
    bass: [130.81, 130.81, 196, 130.81, 146.83, 146.83, 220, 146.83, 164.81, 164.81, 246.94, 164.81, 196, 196, 146.83, 196],
    bpm: 138,
    wave: 'triangle',
  },
  kofte: {
    lead: [440, 0, 523.25, 0, 659.25, 0, 587.33, 523.25, 440, 0, 523.25, 587.33, 659.25, 0, 523.25, 0],
    bass: [110, 0, 164.81, 0, 130.81, 0, 164.81, 0, 110, 0, 146.83, 0, 164.81, 0, 130.81, 0],
    bpm: 156,
    wave: 'triangle',
  },
  bitpazari: {
    lead: [523.25, 659.25, 783.99, 0, 880, 783.99, 659.25, 0, 587.33, 739.99, 880, 0, 783.99, 659.25, 523.25, 0],
    bass: [130.81, 0, 196, 0, 174.61, 0, 196, 0, 146.83, 0, 220, 0, 196, 0, 130.81, 0],
    bpm: 164,
    wave: 'sine',
  },
  fenerci: {
    lead: [329.63, 0, 0, 392, 369.99, 0, 329.63, 0, 293.66, 0, 329.63, 0, 440, 0, 392, 0],
    bass: [82.41, 0, 123.47, 0, 98, 0, 123.47, 0, 87.31, 0, 110, 0, 98, 0, 82.41, 0],
    bpm: 168,
    wave: 'triangle',
  },
  sicaktas: {
    lead: [587.33, 0, 698.46, 659.25, 783.99, 0, 880, 783.99, 698.46, 659.25, 587.33, 0, 659.25, 698.46, 880, 0],
    bass: [146.83, 146.83, 220, 0, 174.61, 174.61, 220, 0, 164.81, 164.81, 220, 0, 146.83, 174.61, 220, 0],
    bpm: 142,
    wave: 'triangle',
  },
  peynirde: {
    lead: [659.25, 0, 783.99, 659.25, 880, 0, 1046.5, 880, 783.99, 0, 659.25, 587.33, 659.25, 783.99, 880, 0],
    bass: [130.81, 0, 196, 164.81, 174.61, 0, 220, 196, 146.83, 0, 196, 164.81, 130.81, 164.81, 196, 0],
    bpm: 148,
    wave: 'triangle',
  },
  tebesir: {
    lead: [523.25, 659.25, 0, 783.99, 659.25, 523.25, 587.33, 659.25, 783.99, 0, 880, 783.99, 659.25, 587.33, 523.25, 0],
    bass: [130.81, 0, 196, 0, 146.83, 0, 220, 0, 164.81, 0, 246.94, 0, 130.81, 164.81, 196, 0],
    bpm: 144,
    wave: 'triangle',
  },
  iskele: {
    lead: [440, 0, 523.25, 587.33, 659.25, 0, 587.33, 523.25, 493.88, 0, 587.33, 659.25, 523.25, 0, 440, 0],
    bass: [110, 0, 164.81, 0, 130.81, 0, 196, 0, 123.47, 0, 164.81, 0, 110, 0, 164.81, 0],
    bpm: 162,
    wave: 'sine',
  },
  misket: {
    lead: [587.33, 0, 739.99, 0, 880, 739.99, 659.25, 0, 587.33, 659.25, 739.99, 880, 739.99, 659.25, 587.33, 0],
    bass: [146.83, 0, 220, 0, 164.81, 0, 220, 0, 146.83, 0, 185, 0, 220, 0, 146.83, 0],
    bpm: 158,
    wave: 'sine',
  },
  hortum: {
    lead: [523.25, 587.33, 659.25, 783.99, 0, 659.25, 783.99, 0, 880, 783.99, 659.25, 587.33, 659.25, 0, 523.25, 0],
    bass: [130.81, 0, 164.81, 196, 174.61, 0, 196, 220, 146.83, 0, 196, 0, 130.81, 196, 130.81, 0],
    bpm: 150,
    wave: 'triangle',
  },
  dondurma: {
    lead: [659.25, 0, 783.99, 880, 1046.5, 0, 880, 783.99, 659.25, 0, 587.33, 659.25, 783.99, 880, 783.99, 0],
    bass: [130.81, 0, 196, 0, 174.61, 0, 220, 0, 146.83, 0, 196, 0, 130.81, 164.81, 196, 0],
    bpm: 152,
    wave: 'sine',
  },
  halat: {
    lead: [392, 392, 0, 493.88, 587.33, 0, 659.25, 587.33, 523.25, 523.25, 0, 587.33, 659.25, 0, 783.99, 0],
    bass: [98, 98, 146.83, 98, 110, 110, 164.81, 110, 130.81, 130.81, 196, 130.81, 146.83, 146.83, 196, 146.83],
    bpm: 140,
    wave: 'triangle',
  },
  trambolin: {
    lead: [523.25, 659.25, 783.99, 1046.5, 0, 880, 783.99, 659.25, 587.33, 739.99, 880, 1174.66, 0, 987.77, 880, 0],
    bass: [130.81, 0, 196, 0, 174.61, 0, 220, 0, 146.83, 0, 220, 0, 196, 0, 130.81, 0],
    bpm: 144,
    wave: 'triangle',
  },
  kopru: {
    lead: [587.33, 0, 659.25, 0, 783.99, 739.99, 659.25, 587.33, 523.25, 0, 587.33, 659.25, 783.99, 0, 880, 0],
    bass: [146.83, 146.83, 0, 220, 130.81, 130.81, 0, 196, 146.83, 146.83, 0, 220, 164.81, 0, 220, 0],
    bpm: 146,
    wave: 'triangle',
  },
  caydanlik: {
    lead: [659.25, 622.25, 659.25, 0, 783.99, 739.99, 783.99, 0, 880, 0, 783.99, 659.25, 587.33, 659.25, 783.99, 0],
    bass: [164.81, 164.81, 246.94, 0, 146.83, 146.83, 220, 0, 130.81, 130.81, 196, 0, 146.83, 164.81, 196, 0],
    bpm: 136,
    wave: 'triangle',
  },
  sandal: {
    lead: [523.25, 0, 659.25, 783.99, 880, 0, 783.99, 659.25, 587.33, 0, 739.99, 880, 783.99, 659.25, 523.25, 0],
    bass: [130.81, 0, 196, 0, 174.61, 0, 220, 0, 146.83, 0, 220, 0, 196, 0, 130.81, 0],
    bpm: 142,
    wave: 'sine',
  },
  karpuz: {
    lead: [587.33, 739.99, 880, 0, 987.77, 880, 739.99, 0, 659.25, 783.99, 987.77, 0, 880, 739.99, 587.33, 0],
    bass: [146.83, 0, 220, 185, 196, 0, 246.94, 220, 164.81, 0, 220, 196, 146.83, 185, 220, 0],
    bpm: 138,
    wave: 'triangle',
  },
  firildak: {
    lead: [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 880, 0],
    bass: [130.81, 0, 196, 0, 174.61, 0, 196, 0, 146.83, 0, 196, 0, 130.81, 164.81, 196, 0],
    bpm: 144,
    wave: 'triangle',
  },
  boss: {
    lead: [523.25, 622.25, 783.99, 0, 880, 783.99, 622.25, 783.99, 932.33, 0, 783.99, 622.25, 587.33, 622.25, 783.99, 0],
    bass: [130.81, 130.81, 196, 130.81, 155.56, 155.56, 233.08, 155.56, 174.61, 174.61, 261.63, 174.61, 196, 196, 155.56, 196],
    bpm: 132,
    wave: 'triangle',
  },
}

let bgmTimer: number | undefined
let bgmStep = 0
let bgmFast = false
let bgmGame = 'duba'

export function vibrate(ms: number) {
  try {
    navigator.vibrate?.(ms)
  } catch {
    /* Vibration API unavailable or blocked. */
  }
}

export function enableSound() {
  if (!sound.enabled || !window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') void audio.resume()
}

function voice(
  ctx: AudioContext,
  startHz: number,
  endHz: number,
  len: number,
  wave: OscillatorType,
  gainPeak = 0.12,
  delay = 0,
) {
  const o = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime + delay
  o.type = wave
  o.frequency.setValueAtTime(startHz, t)
  o.frequency.exponentialRampToValueAtTime(Math.max(20, endHz), t + len)
  g.gain.setValueAtTime(0.001, t)
  g.gain.linearRampToValueAtTime(gainPeak, t + Math.min(0.012, len * 0.25))
  g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  o.connect(g).connect(ctx.destination)
  o.start(t)
  o.stop(t + len + 0.01)
}

function bgmTick() {
  if (!audio || !sound.enabled || audio.state !== 'running') return
  const tr = tracks[bgmGame] ?? tracks.duba
  const step = bgmStep++ % tr.lead.length
  const lead = tr.lead[step]
  const low = tr.bass[step]
  const pitch = bgmFast ? 1.06 : 1
  if (lead) voice(audio, lead * pitch, lead * pitch * 0.995, 0.12, tr.wave, 0.03)
  if (low) voice(audio, low * pitch, low * pitch * 0.98, 0.13, 'sine', 0.044)
  if (step % 4 === 0) voice(audio, 125, 44, 0.06, 'sine', 0.036)
  else if (step % 2 === 1) voice(audio, 940, 420, 0.025, 'triangle', 0.014)
}

export function setMusic(active: boolean, urgent = false, gameId = bgmGame) {
  const changed = bgmFast !== urgent || bgmGame !== gameId
  bgmFast = urgent
  bgmGame = gameId
  if (!active || !sound.enabled) {
    if (bgmTimer !== undefined) {
      clearInterval(bgmTimer)
      bgmTimer = undefined
    }
    return
  }
  if (bgmTimer !== undefined && !changed) return
  if (bgmTimer !== undefined) clearInterval(bgmTimer)
  const tr = tracks[bgmGame] ?? tracks.duba
  bgmTimer = window.setInterval(bgmTick, urgent ? Math.round(tr.bpm * 0.82) : tr.bpm)
}

export function play(event: Tone) {
  if (!audio || !sound.enabled) return
  switch (event) {
    case 'click':
      voice(audio, 660, 350, 0.06, 'triangle', 0.11)
      break
    case 'step':
      voice(audio, 310, 160, 0.055, 'triangle', 0.095)
      break
    case 'jump':
      voice(audio, 250, 810, 0.15, 'sine', 0.13)
      voice(audio, 390, 1020, 0.11, 'triangle', 0.065, 0.02)
      break
    case 'hit':
      voice(audio, 185, 40, 0.15, 'triangle', 0.17)
      voice(audio, 98, 34, 0.12, 'sawtooth', 0.075)
      break
    case 'drop':
      voice(audio, 480, 100, 0.22, 'sine', 0.13)
      voice(audio, 310, 560, 0.09, 'sine', 0.075, 0.14)
      break
    case 'whistle':
      voice(audio, 1340, 1580, 0.09, 'sine', 0.11)
      voice(audio, 1520, 1680, 0.13, 'sine', 0.11, 0.07)
      break
    case 'goal':
      voice(audio, 523.25, 523.25, 0.11, 'triangle', 0.12)
      voice(audio, 783.99, 880, 0.17, 'sine', 0.13, 0.06)
      voice(audio, 1046.5, 1046.5, 0.14, 'triangle', 0.08, 0.11)
      break
    case 'win':
      voice(audio, 523.25, 523.25, 0.13, 'triangle', 0.12, 0)
      voice(audio, 659.25, 659.25, 0.13, 'triangle', 0.12, 0.075)
      voice(audio, 783.99, 783.99, 0.15, 'triangle', 0.13, 0.15)
      voice(audio, 1046.5, 1174.66, 0.36, 'sine', 0.15, 0.225)
      break
  }
}

export function effects() {
  const parts: {
    x: number
    y: number
    vx: number
    vy: number
    col: string
    left: number
    star: boolean
  }[] = []
  const rings: { x: number; y: number; r: number; col: string; left: number; max: number }[] = []
  const words: { x: number; y: number; text: string; col: string; left: number; age: number }[] = []
  let shake = 0,
    freeze = 0,
    flash = 0
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
  const fx: FX = {
    burst(x, y, col, n = 10) {
      if (reduced) return
      rings.push({ x, y, r: 8, col, left: 0.36, max: 0.36 })
      for (let j = 0; j < n; j++) {
        const angle = (Math.PI * 2 * j) / n + (Math.random() - 0.5) * 0.45
        const speed = 115 + Math.random() * 205
        parts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 95,
          col: j % 3 ? col : cream,
          left: 0.38 + Math.random() * 0.34,
          star: j % 3 === 0,
        })
      }
    },
    say(x, y, text, col = gold) {
      words.push({ x, y, text, col, left: 0.9, age: 0 })
    },
    shake(n) {
      if (!reduced) {
        shake = n
        if (n >= 6) {
          freeze = 0.036
          flash = 0.24
          vibrate(24)
        } else {
          vibrate(12)
        }
      }
    },
    sound: play,
  }
  return {
    fx,
    hitstop(dt: number) {
      if (freeze <= 0) return false
      freeze = Math.max(0, freeze - dt)
      return true
    },
    begin(c: C) {
      if (shake > 0) c.translate((Math.random() - 0.5) * shake * 2, (Math.random() - 0.5) * shake * 2)
    },
    draw(c: C, dt: number) {
      shake = Math.max(0, shake - dt * 35)
      if (flash > 0) {
        flash = Math.max(0, flash - dt * 2.4)
        c.fillStyle = 'rgba(255,250,228,' + flash.toFixed(3) + ')'
        c.fillRect(0, 0, 390, 676)
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i]
        r.left -= dt
        const p = 1 - Math.max(0, r.left) / r.max
        c.save()
        c.globalAlpha = Math.max(0, 1 - p)
        arc(c, r.x, r.y, 10 + p * 48, 0, Math.PI * 2, r.col, 4 * (1 - p) + 1)
        c.restore()
        if (r.left <= 0) rings.splice(i, 1)
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.left -= dt
        p.vy += 620 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        c.save()
        c.translate(p.x, p.y)
        c.rotate(p.left * 9.5)
        if (p.star) star(c, 0, 0, 6, p.col)
        else box(c, -3.4, -4.4, 6.8, 8.8, p.col, 1.5, 1)
        c.restore()
        if (p.left <= 0) parts.splice(i, 1)
      }
      for (let i = words.length - 1; i >= 0; i--) {
        const w = words[i]
        w.age += dt
        w.left -= dt
        w.y -= dt * 56
        const punch = reduced ? 1 : w.age < 0.14 ? 0.6 + Math.sin((w.age / 0.14) * (Math.PI * 0.68)) * 0.55 : 1
        c.save()
        c.translate(w.x, w.y)
        c.scale(punch, punch)
        c.globalAlpha = Math.min(1, w.left * 3.5)
        pop(c, w.text, 0, 0, 22, w.col)
        c.restore()
        if (w.left <= 0) words.splice(i, 1)
      }
    },
  }
}
