import '@fontsource-variable/nunito'
import '@fontsource/bowlby-one-sc'
import './style.css'
import { renderSVG } from 'uqr'
import confetti from 'canvas-confetti'
import { supportsTilt, tiltController } from './tilt.ts'
import {
  createElement,
  Play,
  Trophy,
  Volume2,
  VolumeX,
  Pause,
  X,
  Grid2x2,
  House,
  RotateCcw,
  ArrowRight,
  CircleHelp,
  Star,
  QrCode,
  ChevronLeft,
  Shuffle,
  type IconNode,
} from 'lucide'
import { prepare3D, view } from './three/index.ts'
import { games } from './games.ts'
import { awards, champions, standings, names, random, W, H, type Input, type Match } from './engine.ts'
import { loadArt, cover, runner, face, pop, gold, cream } from './art.ts'
import { enableSound, play, setMusic, sound, effects, vibrate } from './effects.ts'

const app = document.querySelector<HTMLElement>('#app')!
const icon = (i: IconNode, size = 24) =>
  createElement(i, { width: size, height: size, 'stroke-width': 2.8 }).outerHTML
const button = (id: string, text: string, i: IconNode, style = '') =>
  '<button data-do="' + id + '" class="btn ' + style + '">' + icon(i) + '<span>' + text + '</span></button>'
const round = (id: string, label: string, i: IconNode) =>
  '<button class="round" data-do="' + id + '" aria-label="' + label + '">' + icon(i) + '</button>'
const audioKey = () =>
  round('sound', sound.enabled ? 'Sesi kapat' : 'Sesi aç', sound.enabled ? Volume2 : VolumeX)
const get = <T extends HTMLElement = HTMLElement>(q: string) => app.querySelector<T>(q)!
let record = 0
try {
  record = Number(localStorage.getItem('rumble.best')) || 0
} catch {
  record = 0
}
let screen = 'home',
  cup = false,
  level = 0,
  stage = 0,
  totals = [0, 0, 0, 0],
  wins = [0, 0, 0, 0]
let order = games.map((_, i) => i),
  scene: Match,
  visual = effects()
let frame = 0,
  elapsed = 0,
  wait = 0,
  clock = 0,
  carry = 0,
  active = -1
const input: Input = { x: 0, y: 0, down: false, tilt: null }
const tilt = tiltController(input)
const game = () => games[order[stage]]
function viewport(page: string, markup: string) {
  cancelAnimationFrame(frame)
  screen = page
  document.body.dataset.screen = page
  app.innerHTML = markup
}
function logo() {
  return `<h1 data-enter aria-label="Rumble Mahalle Kupası">
 <svg viewBox="0 0 640 236" role="img" aria-label="Rumble">
 <defs><linearGradient id="lemon" x2="0" y2="1"><stop stop-color="#fff47e"/><stop offset=".37" stop-color="#ffe027"/><stop offset="1" stop-color="#ffae08"/></linearGradient>
 <text id="word" text-anchor="middle" x="320" y="149" textLength="575" lengthAdjust="spacingAndGlyphs">RUMBLE</text></defs>
 <g transform="skewX(-7) translate(13,0)" stroke-linejoin="round">
 <use href="#word" y="10" stroke="#fffdf3" stroke-width="38"/><use href="#word" y="12" stroke="#071527" stroke-width="30"/>
 <use href="#word" y="10" stroke="#06172b" stroke-width="23" fill="#e84a12"/>
 <use href="#word" stroke="#06172b" stroke-width="21"/><use href="#word" y="3" fill="#e75513"/>
 <use href="#word" fill="#fff8bc" y="-5"/><use href="#word" fill="url(#lemon)" y="-1"/></g>
 <path d="M83 165L557 165 538 223 102 223Z" fill="#081728" stroke="#081728" stroke-width="9" stroke-linejoin="round"/>
 <path d="M82 164L558 164 541 213 99 213Z" fill="#f4312b" stroke="#081728" stroke-width="7" stroke-linejoin="round"/>
 <path d="M116 172h36l-8 9h-18zm408 0h-36l8 9h18z" fill="#ffae61"/>
 <text x="320" y="202" fill="#fffcef" text-anchor="middle" class="tag">MAHALLE KUPASI</text></svg></h1>`
}
function home() {
  confetti.reset()
  stopInput()
  viewport(
    'home',
    `<header>${record ? '<span class="record">' + icon(Trophy) + 'Rekor ' + record + '</span>' : ''}<div class="tools">${audioKey()}${round('help', 'Nasıl oynanır?', CircleHelp)}</div></header>
 ${location.protocol.startsWith('http') && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) ? button('qr', 'Telefonda Aç', QrCode, 'qr') : ''}
 <div class="menu">${logo()}<div class="actions">
 ${button('cup', 'Kupaya Başla', Play, 'main')}${button('pick', 'Oyun Seç', Grid2x2)}
 </div></div>`,
  )
}
function modal(html: string, back: string) {
  if (app.querySelector('.overlay')) return
  for (const el of app.children) (el as HTMLElement).inert = true
  const section = document.createElement('div')
  section.className = 'overlay'
  section.innerHTML = '<section class="panel">' + round(back, 'Kapat', X) + html + '</section>'
  app.append(section)
  section.querySelector('button')?.focus()
}
function closeModal() {
  get('.overlay').remove()
  for (const el of app.children) (el as HTMLElement).inert = false
}
function pick() {
  stopInput()
  viewport(
    'pick',
    `<div class="picker"><div class="bar">${round('home', 'Ana menü', ChevronLeft)}<h2>Oyun Seç</h2>${audioKey()}</div>
 <div class="level-row"><div class="level">${['Normal', 'Zor'].map((v, i) => '<button aria-pressed="' + (level === i) + '" data-do="level' + i + '">' + v + '</button>').join('')}</div>${button('rand', 'Rastgele', Shuffle, 'mini')}</div>
 <div class="grid">${games.map((g, i) => '<button class="tile" ' + (g.three ? 'data-three ' : '') + 'data-do="game' + i + '"><em class="cat" data-kind="' + g.category + '">' + g.category + '</em><canvas width="525" height="297"></canvas><strong>' + g.name + '</strong></button>').join('')}</div></div>`,
  )
  app.querySelectorAll('canvas').forEach((el, i) => {
    cover(el.getContext('2d')!, i)
  })
}
function avatars() {
  app.querySelectorAll<HTMLCanvasElement>('[data-face]').forEach((el) => {
    const id = Number(el.dataset.face),
      c = el.getContext('2d')!
    c.lineJoin = c.lineCap = 'round'
    if (el.closest('.champ')) runner(c, id, 48, 98, 39, 0, 1, false, 'stand')
    else face(c, id, 45, 46, 33)
  })
}
function start(isCup: boolean, index = 0) {
  cup = isCup
  stage = 0
  totals = [0, 0, 0, 0]
  wins = [0, 0, 0, 0]
  order = cup ? games.map((_, i) => i) : [index]
  ready()
}
function ready() {
  stopInput()
  elapsed = 0
  carry = 0
  wait = 0
  visual = effects()
  const g = game()
  const tips: Record<string, string> = {
    duba: 'Sürükle • Bırakınca omuz at',
    pazar: 'Ürünleri sırayla seç',
    roof: 'Basılı tut • Bırakınca sıçra',
    tea: 'Tepsiyi dengele',
    ball: 'Önce şut, sonra kurtarış',
    race: 'Sarı dolmuş senin',
    kofte: 'Ritme göre dokun • ×2’de çift dokun',
    bitpazari: 'Sandık seç • Risk al ya da cebe at',
    fenerci: 'Işıktan kaç • Paketi kapıya götür',
    sicaktas: 'Sürükle • Bırakınca çubuktan zıpla',
    peynirde: 'Sarı merkeze koş • Bırakınca omuz at',
    tebesir: 'Halka çiz, bölgene dön • Çizgi kes +4',
    iskele: 'Gizlice tekne seç • Kapasiteye dikkat',
    misket: 'Aşağı çek bırak • Sarı merkeze nişan al',
    hortum: 'Boruya dokun döndür • Yangını söndür',
    dondurma: 'Tam ortada dokun • Dev Maraş kulesi diz',
    halat: 'Yeşil bölgede dokun • 2’ye 2 halat çek',
    trambolin: 'Sürükle yıldız kap • Bırakıp mega zıpla',
    kopru: 'Sağlam tahtayı seç • Köprüden finişe koş',
    caydanlik: 'Sürükle kaç • Bırakıp çaydanlığı devret',
    sandal: 'SOL ↔ SAĞ sırayla kürek çek',
    karpuz: 'Meyveleri kaydırarak kes • Bombadan kaç',
    firildak: 'Çarkta altın kap • Bırakıp rakipleri it',
    boss: '3 etaplı Kaptan Gaga finali!',
  }
  scene = g.create(random(crypto.getRandomValues(new Uint32Array(1))[0]), !cup && !!level, visual.fx)
  viewport(
    'ready',
    `<div class="cabinet"><div class="topline"><b>MAHALLE KUPASI</b><strong>${icon(Star, 18)} ${totals[0]}</strong></div><div class="machine">
 <canvas id="board" aria-label="${g.name}" width="${W * 2}" height="${H * 2}"></canvas>
 <div class="hud">${round('exit', 'Geri dön', ChevronLeft)}<span>${cup ? 'TUR ' + (stage + 1) + ' / ' + order.length : g.category}</span>${audioKey()}</div>
 <section class="intro"><canvas id="poster" width="665" height="376"></canvas><div class="eyebrow">${g.three ? '3B • ' : ''}${g.category} • ${scene.duration} sn</div>
 <h2>${g.name}</h2><p>${g.instruction}</p><div class="tip">${g.tip}</div>
 <div id="optional">${g.id === 'tea' && supportsTilt() ? '<button class="tilt" data-do="tilt" aria-pressed="false">Eğerek oyna</button>' : ''}</div>${button('play', 'Oyna', Play, 'main')}</section></div><div class="bottomline">${tips[g.id]}</div></div>`,
  )
  cover(get<HTMLCanvasElement>('#poster').getContext('2d')!, order[stage])
  if (g.three) {
    const playButton = get<HTMLButtonElement>('[data-do=play]')
    const caption = playButton.querySelector('span')!
    playButton.disabled = true
    caption.textContent = 'Hazırlanıyor…'
    void prepare3D()
      .then((supported) => {
        if (!supported)
          playButton.dataset.failed =
            'Bu oyun WebGL 2 desteği gerektiriyor. Tarayıcında donanım hızlandırmayı açıp tekrar dene.'
        else if (screen === 'ready') {
          // Show the live 3D arena softly right behind the intro card for seamless Nintendo-style entry
          const board = app.querySelector<HTMLCanvasElement>('#board')
          if (board) {
            const c = board.getContext('2d')!
            c.setTransform(2, 0, 0, 2, 0, 0)
            c.clearRect(0, 0, W, H)
            scene.draw(c)
            c.clearRect(0, 0, W, H)
          }
        }
      })
      .catch((err) => {
        console.error(err)
        playButton.dataset.failed = '3B sahne yüklenemedi. Bağlantını kontrol edip tekrar dene.'
      })
      .finally(() => {
        playButton.disabled = false
        caption.textContent = playButton.dataset.failed ? 'Ayrıntılar' : 'Oyna'
      })
  }
}
function stopInput() {
  active = -1
  input.down = false
  tilt.stop()
  setMusic(false)
}
function hud() {
  get('.hud').innerHTML =
    round('pause', 'Duraklat', Pause) +
    '<span><small>' +
    (cup ? 'TUR ' + (stage + 1) + ' / ' + order.length : level ? 'ZOR' : 'NORMAL') +
    '</small>' +
    game().name +
    '</span><b id="clock">' +
    scene.duration +
    '</b><i></i>'
}
function draw(dt: number) {
  const c = get<HTMLCanvasElement>('#board').getContext('2d')!
  c.setTransform(2, 0, 0, 2, 0, 0)
  c.lineJoin = c.lineCap = 'round'
  c.save()
  c.clearRect(0, 0, W, H)
  visual.begin(c)
  scene.draw(c)
  visual.draw(c, dt)
  c.restore()
  if (wait > 0) {
    c.fillStyle = '#0a122452'
    c.fillRect(0, 0, W, H)
    const isGo = wait <= 0.73
    const phase = isGo ? 1 - wait / 0.73 : 1 - (wait - 0.73) / 0.65
    const punch = phase < 0.25 ? 0.6 + Math.sin((phase / 0.25) * (Math.PI * 0.7)) * 0.62 : 1
    c.save()
    c.translate(W / 2, 306)
    if (isGo) {
      c.save()
      c.globalAlpha = Math.max(0, 0.36 * (1 - phase))
      c.rotate(phase * 0.7)
      c.fillStyle = gold
      for (let i = 0; i < 12; i++) {
        c.rotate(Math.PI / 6)
        c.beginPath()
        c.moveTo(0, 0)
        c.lineTo(-14, -220)
        c.lineTo(14, -220)
        c.closePath()
        c.fill()
      }
      c.restore()
    }
    c.scale(punch, punch)
    pop(c, isGo ? 'Başla!' : 'Hazır?', 0, 0, isGo ? 60 : 54, isGo ? gold : cream)
    c.restore()
  } else {
    const left = scene.duration - elapsed
    if (left <= 3 && left > 0) {
      const pulse = 0.14 + Math.abs(Math.sin(elapsed * 11)) * 0.14
      const g = c.createRadialGradient(W / 2, H / 2, W * 0.36, W / 2, H / 2, H * 0.56)
      g.addColorStop(0, 'rgba(255,40,30,0)')
      g.addColorStop(1, 'rgba(255,42,32,' + pulse.toFixed(3) + ')')
      c.fillStyle = g
      c.fillRect(0, 0, W, H)
    }
  }
}
function run() {
  screen = 'play'
  document.body.dataset.screen = 'play'
  setMusic(true, false, game().id)
  clock = performance.now()
  frame = requestAnimationFrame(tick)
}
function tick(now: number) {
  const dt = Math.max(0, Math.min(0.12, (now - clock) / 1000))
  clock = now
  if (wait > 0) {
    const prev = wait
    wait = Math.max(0, wait - dt)
    if (prev > 0.73 && wait <= 0.73) {
      play('whistle')
      vibrate(25)
    }
  } else if (!visual.hitstop(dt)) {
    carry += dt
    while (carry >= 1 / 120) {
      scene.update(1 / 120, input)
      carry -= 1 / 120
      elapsed += 1 / 120
    }
    const left = Math.max(0, Math.ceil(scene.duration - elapsed)),
      timer = get('#clock')
    if (timer.textContent !== String(left)) {
      timer.textContent = String(left)
      if (left <= 3 && left > 0) {
        timer.classList.add('urgent')
        setMusic(true, true, game().id)
        play('step')
        vibrate(14)
      }
    }
    get('.hud i').style.transform = 'scaleX(' + Math.max(0, 1 - elapsed / scene.duration) + ')'
  }
  draw(dt)
  if (elapsed >= scene.duration || scene.done?.()) result()
  else frame = requestAnimationFrame(tick)
}
function pause() {
  if (screen !== 'play') return
  cancelAnimationFrame(frame)
  setMusic(false)
  screen = 'paused'
  input.down = false
  active = -1
  modal(
    '<h2>Mola</h2>' +
      button('resume', 'Devam Et', Play, 'main') +
      (!cup ? button('retry', 'Baştan Oyna', RotateCcw) : '') +
      button('home', 'Ana Menü', House),
    'resume',
  )
}
function table(scores: number[], addition?: number[], unit = '') {
  return (
    '<div class="scores">' +
    standings(scores, wins)
      .map(
        (i, rank) =>
          `<div style="--i:${rank}" class="score ${i === 0 ? 'me' : ''}"><canvas data-face="${i}" width="90" height="90"></canvas><b>${names[i]}</b><span>${scores[i]} ${unit}</span>${addition ? '<strong>+' + addition[i] + icon(Star, 18) + '</strong>' : icon(Star, 18)}</div>`,
      )
      .join('') +
    '</div>'
  )
}
function result() {
  stopInput()
  screen = 'result'
  const { scores, unit, message, teams } = scene.finish(),
    stars = awards(scores, teams)
  totals = totals.map((s, i) => s + stars[i])
  wins = wins.map((w, i) => w + Number(stars[i] >= 2))
  const won = stars[0] >= 2
  play(won ? 'win' : 'drop')
  modal(
    `<div class="eyebrow">${cup ? 'TUR ' + (stage + 1) + ' / ' + order.length : game().name}</div><h2>${won ? 'Harikasın!' : 'Tur bitti!'}</h2><p>${message}</p>${table(scores, stars, unit)}
 ${cup ? '<div class="points">' + icon(Star, 18) + 'Toplam ' + totals[0] + ' yıldız</div>' + button('next', stage + 1 === order.length ? 'Kupa Töreni' : 'Sıradaki Oyun', ArrowRight, 'main') : button('retry', 'Tekrar Oyna', RotateCcw, 'main') + button('pick', 'Oyun Seç', Grid2x2)}`,
    'home',
  )
  avatars()
}
function finale() {
  const ranked = standings(totals, wins),
    leaders = champions(totals, wins),
    id = leaders[0],
    tied = leaders.length > 1,
    best = totals[0] > record
  if (best) {
    record = totals[0]
    try {
      localStorage.setItem('rumble.best', String(record))
    } catch {
      /* Private browsing can disable storage. */
    }
  }
  viewport(
    'final',
    `<div class="stage-final"><canvas id="podium-stage" width="${W * 2}" height="${H * 2}" aria-hidden="true"></canvas><section class="panel podium"><div class="champ">${icon(Trophy, 54)}${leaders.map((i) => `<canvas width="120" height="144" aria-label="${names[i]}" data-face="${i}"></canvas>`).join('')}</div>
 <h2>${tied ? 'Ortak zafer!' : id === 0 ? 'Kupa senin!' : names[id] + ' kazandı!'}</h2><p>${best ? 'Yeni kişisel rekor!' : 'Mahalle Kupası'}</p>
 ${table(totals)}${button('cup', 'Rövanş', RotateCcw, 'main')}${button('home', 'Ana Menü', House)}</section></div>`,
  )
  avatars()
  play('win')
  vibrate(45)
  if (view) {
    const startAt = performance.now()
    const board = get<HTMLCanvasElement>('#podium-stage')
    const ctx = board.getContext('2d')!
    view.drawPodium(ctx, ranked, leaders, 0)
    const spinPodium = (now: number) => {
      if (screen !== 'final') return
      view.drawPodium(ctx, ranked, leaders, (now - startAt) / 1000)
      frame = requestAnimationFrame(spinPodium)
    }
    frame = requestAnimationFrame(spinPodium)
  }
  for (const side of [0, 1])
    void confetti({
      particleCount: 82,
      angle: side ? 125 : 55,
      spread: 68,
      origin: { x: side, y: 0.74 },
      colors: ['#ffda18', '#ff5143', '#56eced', '#fff7ec'],
      shapes: ['star', 'square'],
      disableForReducedMotion: true,
      ticks: 156,
    })
}
app.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>('[data-do]')
  if (!b) return
  const a = b.dataset.do!
  enableSound()
  if (a !== 'sound') play('click')
  if (a.startsWith('game')) start(false, Number(a.slice(4)))
  if (a.startsWith('level')) {
    level = Number(a.slice(5))
    pick()
  }
  switch (a) {
    case 'reload':
      location.reload()
      break
    case 'cup':
      start(true)
      break
    case 'pick':
      pick()
      break
    case 'rand':
      start(false, Math.floor(Math.random() * games.length))
      break
    case 'home':
      home()
      break
    case 'exit':
      if (cup && stage)
        modal(
          '<h2>Kupadan çık?</h2><p>Bu maçın puanları silinir.</p>' +
            button('close', 'Geri Dön', ArrowRight, 'main') +
            button('home', 'Kupadan Çık', House),
          'close',
        )
      else if (cup) home()
      else pick()
      break
    case 'qr':
      modal(
        '<h2>Telefonda Aç</h2><p>Aynı ağa bağlı telefonunla bu kodu okut.</p><div class="code">' +
          renderSVG(location.origin + location.pathname, { border: 3, ecc: 'M' }) +
          '</div><p>Her cihaz kendi kupasını oynar.</p>',
        'close',
      )
      break
    case 'help':
      modal(
        '<h2>Mahalle Kupası</h2><p>Kırmızı bandanalı Kedi sensin. Üç bota karşı yarışıyorsun. Her oyundan önce kuralları göreceksin.</p><p>Birincilik 2 yıldız, takım zaferi 4 yıldız getirir. Diğer mikro oyunlarda puan alırsan 1 yıldız kazanırsın.</p>' +
          button('close', 'Anladım', Play, 'main'),
        'close',
      )
      break
    case 'close':
      closeModal()
      break
    case 'sound':
      sound.enabled = !sound.enabled
      enableSound()
      if (!sound.enabled) setMusic(false)
      else if (screen === 'play') setMusic(true, false, game().id)
      play('click')
      b.outerHTML = audioKey()
      break
    case 'pause':
      pause()
      break
    case 'resume':
      closeModal()
      run()
      break
    case 'tilt': {
      if (b.getAttribute('aria-pressed') === 'true') {
        tilt.stop()
        b.setAttribute('aria-pressed', 'false')
        b.textContent = 'Eğerek oyna'
        break
      }
      const launch = get<HTMLButtonElement>('[data-do=play]')
      b.disabled = launch.disabled = true
      void tilt.start().then((granted) => {
        if (!b.isConnected) {
          tilt.stop()
          return
        }
        b.disabled = launch.disabled = false
        b.setAttribute('aria-pressed', String(granted))
        b.textContent = granted ? 'Eğme açık • Dokunmaya dön' : 'Sensör izni yok • Dokunarak oyna'
      })
      break
    }
    case 'play':
      if (b.dataset.failed) {
        modal(
          '<h2>Oyun açılamadı</h2><p>' +
            b.dataset.failed +
            '</p>' +
            button('pick', 'Oyun Seç', Grid2x2, 'main'),
          'close',
        )
        break
      }
      get('.intro').remove()
      hud()
      wait = 1.38
      draw(0)
      run()
      break
    case 'retry':
      ready()
      break
    case 'next':
      if (++stage === order.length) finale()
      else ready()
      break
  }
})
function handle(e: PointerEvent) {
  const el = e.target as HTMLElement
  if (screen !== 'play' || wait > 0 || el.id !== 'board') return
  const down = e.type === 'pointerdown'
  if (down) {
    if (active !== -1) return
    active = e.pointerId
    el.setPointerCapture(active)
  }
  if (active !== e.pointerId) return
  const r = el.getBoundingClientRect()
  const x = (input.x = ((e.clientX - r.left) * W) / r.width),
    y = (input.y = ((e.clientY - r.top) * H) / r.height)
  if (down) {
    input.down = true
    scene.press?.(x, y)
  } else if (e.type === 'pointermove') scene.move?.(x, y)
  else {
    active = -1
    input.down = false
    if (e.type === 'pointerup') scene.release?.(x, y)
  }
}
for (const event of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'] as const)
  app.addEventListener(event, handle)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause()
})
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (screen === 'play') pause()
    else if (app.querySelector('.overlay')) get('.overlay button').click()
    else if (screen === 'pick') home()
  }
})

loadArt()
  .then(home)
  .catch(() => {
    app.innerHTML =
      '<section class="panel"><h2>Görseller yüklenemedi</h2><button class="btn main" data-do="reload">Tekrar Dene</button></section>'
  })
