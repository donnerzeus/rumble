import '@fontsource-variable/nunito'
import '@fontsource/bowlby-one-sc'
import './style.css'
import { renderSVG } from 'uqr'
import confetti from 'canvas-confetti'
import { supportsTilt, tiltController } from './tilt.ts'
import {
  Play,
  Trophy,
  Volume2,
  VolumeX,
  Pause,
  Grid2x2,
  House,
  RotateCcw,
  ArrowRight,
  CircleHelp,
  Star,
  QrCode,
  ChevronLeft,
  Shuffle,
  Users,
  DoorOpen,
} from 'lucide'
import { prepare3D, view } from './three/index.ts'
import { drawCup, games } from './games.ts'
import { app, button, closeModal, get, icon, modal, notice, round, safe } from './ui.ts'
import {
  awards,
  champions,
  standings,
  mute,
  names,
  random,
  solo,
  W,
  H,
  type Input,
  type Match,
  type Opts,
} from './engine.ts'
import { friendsPage, inviteLink, invitePage, lobbyPage, seatNames } from './lobby.ts'
import {
  connect,
  createRoom,
  roomExists,
  type Connection,
  type End,
  type Incoming,
  type Page,
  type Plan,
  type Player,
  type Start,
} from './net.ts'
import { cues, guestRun, hostRun, localRun, type Run } from './round.ts'
import { loadArt, cover, runner, face, label, pop, gold, cream } from './art.ts'
import { enableSound, play, setMusic, sound, effects, vibrate } from './effects.ts'

const audioKey = () =>
  round('sound', sound.enabled ? 'Sesi kapat' : 'Sesi aç', sound.enabled ? Volume2 : VolumeX)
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
  active = -1,
  run: Run,
  stalled = false,
  resultAt = -Infinity,
  cupLength = 6
const input: Input = { x: 0, y: 0, down: false, tilt: null }
const tilt = tiltController(input)
const game = () => games[order[stage]]

type Room = {
  code: string
  link: Connection
  you: number
  host: number
  players: Player[]
  last: End | null
  /** The round being played, from the host's start message until its result. */
  round: Start | null
  guest: ReturnType<typeof guestRun> | null
  hosted: ReturnType<typeof hostRun> | null
  opts: Opts | null
  /** Seats that have loaded the current game. */
  loaded: Set<number>
  /** Side-by-side rounds: each seat's own score, and this device's full result once it is done. */
  reports: Map<number, number>
  local: number[] | null
  message: string
  deadline: number
}
let room: Room | null = null
const hosting = () => !!room && room.you === room.host
const mySeat = () => (room ? room.you : 0)
const labels = () => (room ? seatNames(room.players) : names)
let nickname = ''
try {
  nickname = localStorage.getItem('rumble.name') ?? ''
} catch {
  /* Private browsing can disable storage. */
}
const online = location.protocol.startsWith('http')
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
 ${button('cup', 'Kupaya Başla', Play, 'main')}${online ? button('friends', 'Arkadaşlarla Oyna', Users) : ''}${button('pick', 'Oyun Seç', Grid2x2)}
 </div></div>`,
  )
}
function pick() {
  stopInput()
  viewport(
    'pick',
    `<div class="picker"><div class="bar">${round(room ? 'lobby' : 'home', room ? 'Odaya dön' : 'Ana menü', ChevronLeft)}<h2>Oyun Seç</h2>${audioKey()}</div>
 <div class="level-row"><div class="level">${['Normal', 'Zor'].map((v, i) => '<button aria-pressed="' + (level === i) + '" data-do="level' + i + '">' + v + '</button>').join('')}</div>${button('rand', 'Rastgele', Shuffle, 'mini')}</div>
 <div class="grid">${games.map((g, i) => '<button class="tile" ' + (g.three ? 'data-three ' : '') + 'data-do="game' + i + '"><em class="cat" data-kind="' + g.category + '">' + g.category + '</em>' + (room && g.live ? '<em class="live">Karşı karşıya</em>' : '') + '<canvas width="525" height="297"></canvas><strong>' + g.name + '</strong></button>').join('')}</div></div>`,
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
  order = cup ? drawCup(room ? cupLength : games.length, Math.random) : [index]
  open('ready')
}
/** Moves on to a page. In a room the host takes everyone along. */
function open(page: Page) {
  if (room) {
    room.loaded.clear()
    room.link.send({ t: 'lobby', page, cup, hard: !!level, order, stage, totals, wins })
  }
  show(page)
}
function show(page: Page) {
  if (page === 'lobby') lobby()
  else if (page === 'ready') ready()
  else if (page === 'final') finale()
  else if (room?.last) showResult(room.last, '')
}
const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0]
const hard = () => !cup && !!level
function deal(seed: number, opts = solo(visual.fx), fx = visual.fx) {
  scene = game().create(random(seed), hard(), fx, opts)
}
function ready() {
  stopInput()
  elapsed = 0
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
  deal(newSeed())
  viewport(
    'ready',
    `<div class="cabinet"><div class="topline"><b>MAHALLE KUPASI</b><strong>${icon(Star, 18)} ${totals[Math.max(0, mySeat())]}</strong></div><div class="machine">
 <canvas id="board" aria-label="${g.name}" width="${W * 2}" height="${H * 2}"></canvas>
 <div class="hud">${round('exit', 'Geri dön', ChevronLeft)}<span>${cup ? 'TUR ' + (stage + 1) + ' / ' + order.length : g.category}</span>${audioKey()}</div>
 <section class="intro"><canvas id="poster" width="665" height="376"></canvas><div class="eyebrow">${g.three ? '3B • ' : ''}${g.category} • ${scene.duration} sn</div>
 <h2>${g.name}</h2><p>${g.instruction}</p><div class="tip">${g.tip}</div>
 ${room ? '<div class="crew">' + (g.live ? 'Hepiniz aynı sahnede yarışacaksınız.' : 'Herkes kendi ekranında aynı turu oynar, puanlar birleşir.') + '</div>' : ''}
 <div id="optional">${g.id === 'tea' && supportsTilt() ? '<button class="tilt" data-do="tilt" aria-pressed="false">Eğerek oyna</button>' : ''}</div>${button(room ? 'go' : 'play', room ? 'Başlat' : 'Oyna', Play, 'main')}</section></div><div class="bottomline">${tips[g.id]}</div></div>`,
  )
  cover(get<HTMLCanvasElement>('#poster').getContext('2d')!, order[stage])
  if (g.three) {
    const playButton = get<HTMLButtonElement>('.intro .main')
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
        caption.textContent = playButton.dataset.failed ? 'Ayrıntılar' : room ? 'Başlat' : 'Oyna'
        if (!room || playButton.dataset.failed || !playButton.isConnected) return
        if (!hosting()) room.link.send({ t: 'input', k: 'ready' })
        crew()
      })
  }
}
/** Tells the host who has loaded the game, and everyone else that the host starts it. */
function crew() {
  const start = app.querySelector<HTMLButtonElement>('.intro .main')
  if (!room || !start || start.dataset.failed) return
  if (!hosting()) {
    start.disabled = true
    start.querySelector('span')!.textContent = 'Oda sahibi başlatacak'
    return
  }
  const guests = room.players.filter((p) => p.online && p.seat !== room!.you)
  const set = guests.filter((p) => room!.loaded.has(p.seat)).length
  if (!start.disabled)
    start.querySelector('span')!.textContent = guests.length ? `Başlat (${set + 1}/${guests.length + 1} hazır)` : 'Başlat'
}
function stopInput() {
  active = -1
  input.down = false
  tilt.stop()
  setMusic(false)
}
/** Round start: forget the finger but keep a tilt sensor the player has just switched on. */
function stopInputKeepingTilt() {
  active = -1
  input.down = false
}
/** Asks a question on top of a page or a result that is already a dialog. */
function modalOver(html: string) {
  const section = document.createElement('div')
  section.className = 'overlay ask'
  section.innerHTML = '<section class="panel">' + html + button('back', 'Vazgeç', ArrowRight) + '</section>'
  app.append(section)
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
  if (room?.round && game().live)
    room.round.names.forEach((name, i) =>
      label(c, name.slice(0, 11), 53 + i * 95, 663, 13, i === mySeat() ? gold : cream, 4),
    )
  c.restore()
  if (wait > 0) {
    c.fillStyle = '#0a122452'
    c.fillRect(0, 0, W, H)
    const isGo = wait <= 0.73
    // A room counts down from about three seconds, so "Hazır?" may hold before its punch
    const phase = isGo ? 1 - wait / 0.73 : wait > 1.38 ? 0.3 : 1 - (wait - 0.73) / 0.65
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
function loop() {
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
    wait = Math.max(0, room?.round ? (room.round.at - room.link.now()) / 1000 : wait - dt)
    if (prev > 0.73 && wait <= 0.73) {
      play('whistle')
      vibrate(25)
    }
  } else if (room || !visual.hitstop(dt)) {
    run.step(dt)
    elapsed = run.elapsed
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
  if (room?.guest && stalled !== room.guest.silence > 2.5) {
    stalled = !stalled
    notice(stalled ? 'Oda sahibi bekleniyor…' : '')
  }
  if (run.over) finished()
  else frame = requestAnimationFrame(tick)
}
function pause() {
  if (screen !== 'play') return
  if (room) {
    // The match goes on for everyone else, so this is only a menu
    letGo()
    modal(
      '<h2>Oda Menüsü</h2><p>Oyun arkada devam ediyor.</p>' +
        button('close', 'Oyuna Dön', Play, 'main') +
        (hosting() ? button('abort', 'Turu Bitir', RotateCcw) : '') +
        button('leave', 'Odadan Çık', DoorOpen),
      'close',
    )
    return
  }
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
function letGo() {
  if (active !== -1) run.touch('cancel', input.x, input.y)
  active = -1
  input.down = false
}
function table(scores: number[], addition?: number[], unit = '') {
  return (
    '<div class="scores">' +
    standings(scores, wins)
      .map(
        (i, rank) =>
          `<div style="--i:${rank}" class="score ${i === mySeat() ? 'me' : ''}"><canvas data-face="${i}" width="90" height="90"></canvas><b>${safe(labels()[i])}</b><span>${scores[i]} ${safe(unit)}</span>${addition ? '<strong>+' + addition[i] + icon(Star, 18) + '</strong>' : icon(Star, 18)}</div>`,
      )
      .join('') +
    '</div>'
  )
}
function finished() {
  if (room) {
    finishRound()
    return
  }
  const { scores, unit, message, teams } = scene.finish(),
    stars = awards(scores, teams)
  tally(stars)
  showResult({ t: 'end', scores, stars, totals, wins, unit }, message)
}
function tally(stars: number[]) {
  totals = totals.map((s, i) => s + stars[i])
  wins = wins.map((w, i) => w + Number(stars[i] >= 2))
}
function showResult({ scores, stars, unit }: End, message: string) {
  stopInput()
  cancelAnimationFrame(frame)
  closeModal()
  if (!app.querySelector('#board')) viewport('result', '')
  screen = 'result'
  resultAt = performance.now()
  const mine = mySeat(),
    won = stars[mine] >= 2,
    last = stage + 1 === order.length
  play(won ? 'win' : 'drop')
  const next = cup
    ? button('next', last ? 'Kupa Töreni' : 'Sıradaki Oyun', ArrowRight, 'main')
    : button('retry', 'Tekrar Oyna', RotateCcw, 'main') + button('pick', 'Oyun Seç', Grid2x2)
  modal(
    `<div class="eyebrow">${cup ? 'TUR ' + (stage + 1) + ' / ' + order.length : game().name}</div><h2>${won ? 'Harikasın!' : 'Tur bitti!'}</h2><p>${message}</p>${table(scores, stars, unit)}
 ${cup && mine >= 0 ? '<div class="points">' + icon(Star, 18) + 'Toplam ' + totals[mine] + ' yıldız</div>' : ''}${room && !hosting() ? '<p class="waiting">Oda sahibi devam edecek…</p>' : next}`,
    room ? 'exit' : 'home',
  )
  if (room) get('.overlay').classList.add('settling')
  avatars()
}
function finale() {
  const ranked = standings(totals, wins),
    leaders = champions(totals, wins),
    id = leaders[0],
    tied = leaders.length > 1,
    best = !room && totals[0] > record,
    who = labels()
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
    `<div class="stage-final"><canvas id="podium-stage" width="${W * 2}" height="${H * 2}" aria-hidden="true"></canvas><section class="panel podium"><div class="champ">${icon(Trophy, 54)}${leaders.map((i) => `<canvas width="120" height="144" aria-label="${safe(who[i])}" data-face="${i}"></canvas>`).join('')}</div>
 <h2>${tied ? 'Ortak zafer!' : id === mySeat() ? 'Kupa senin!' : safe(who[id]) + ' kazandı!'}</h2><p>${best ? 'Yeni kişisel rekor!' : 'Mahalle Kupası'}</p>
 ${table(totals)}${room && !hosting() ? '<p class="waiting">Oda sahibi devam edecek…</p>' : button('cup', 'Rövanş', RotateCcw, 'main')}${!room ? button('home', 'Ana Menü', House) : hosting() ? button('lobby', 'Odaya Dön', Users) : button('leave', 'Odadan Çık', DoorOpen)}</section></div>`,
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

// ---- Rooms ----
function lobby() {
  stopInput()
  viewport('lobby', lobbyPage(room!, cupLength))
  avatars()
}
function problem(text: string) {
  const line = app.querySelector('.problem')
  if (line) line.textContent = text
}
function friends() {
  stopInput()
  viewport('friends', friendsPage(nickname))
}
function invite(code: string) {
  viewport('friends', invitePage(nickname, code))
}
function takeName() {
  nickname = get<HTMLInputElement>('#name').value.trim().slice(0, 12) || 'Oyuncu'
  try {
    localStorage.setItem('rumble.name', nickname)
  } catch {
    /* Private browsing can disable storage. */
  }
}
/** Runs one of the slow room requests with the buttons locked. */
async function request(work: () => Promise<string | null>, failure: string) {
  takeName()
  const buttons = app.querySelectorAll<HTMLButtonElement>('.friends .btn')
  buttons.forEach((b) => (b.disabled = true))
  problem('')
  const code = await work().catch(() => {
    problem('Sunucuya ulaşılamadı. Bağlantını kontrol edip tekrar dene.')
    return ''
  })
  if (code) join(code)
  else if (code === null) problem(failure)
  buttons.forEach((b) => (b.disabled = false))
}
function join(code: string) {
  history.replaceState(null, '', '?oda=' + code)
  viewport('joining', '<section class="panel"><h2>Bağlanıyor…</h2></section>')
  const link = connect(code, nickname, {
    message: (m) => room?.link === link && receive(m),
    online: (ok) => room?.link === link && notice(ok ? '' : 'Bağlantı koptu, yeniden bağlanılıyor…'),
    removed(why) {
      if (room?.link !== link) return
      leave()
      notice(why, 5)
    },
  })
  room = {
    code,
    link,
    you: -1,
    host: -1,
    players: [],
    last: null,
    round: null,
    guest: null,
    hosted: null,
    opts: null,
    loaded: new Set(),
    reports: new Map(),
    local: null,
    message: '',
    deadline: 0,
  }
  void stayAwake()
}
/** Keeps the screen on in a room. If the host's phone locks, everyone's match stops. */
let awake: WakeLockSentinel | null = null
async function stayAwake() {
  if (!room || document.hidden || (awake && !awake.released)) return
  // Refused in low power mode and missing in older browsers. The room works without it.
  const lock = await navigator.wakeLock?.request('screen').catch(() => null)
  if (room) awake = lock ?? null
  else void lock?.release()
}
function leave() {
  void awake?.release()
  awake = null
  dropRound()
  room?.link.leave()
  room = null
  cup = false
  notice('')
  history.replaceState(null, '', location.pathname)
  home()
}
function follow(plan: Plan) {
  cup = plan.cup
  level = Number(plan.hard)
  order = plan.order
  stage = plan.stage
  totals = plan.totals
  wins = plan.wins
}
function dropRound() {
  if (!room) return
  clearTimeout(room.deadline)
  Object.assign(room, { round: null, guest: null, hosted: null, opts: null, local: null })
  cancelAnimationFrame(frame)
}
/** The host left or reloaded, and the running match went with them. */
function cancelRound() {
  dropRound()
  if (hosting()) {
    room!.link.send({ t: 'end', cancel: true })
    open('lobby')
  } else lobby()
}
function receive(m: Incoming) {
  const r = room!
  switch (m.t) {
    case 'welcome': {
      const keep = r.round && m.game?.seed === r.round.seed && m.host === r.host && m.you === r.you
      Object.assign(r, { you: m.you, host: m.host, players: m.players, last: m.last })
      if (keep) return
      const had = r.round?.seed
      dropRound()
      if (m.lobby) follow(m.lobby)
      if (hosting() && (m.game || !m.lobby)) {
        if (m.game) r.link.send({ t: 'end', cancel: true })
        open('lobby')
      } else if (m.game && m.game.seed !== had) begin(m.game)
      else show(m.game ? 'lobby' : (m.lobby?.page ?? 'lobby'))
      return
    }
    case 'players': {
      const moved = m.host !== r.host
      r.host = m.host
      r.players = m.players
      if (r.round && moved) {
        notice('Oda sahibi ayrıldı, tur iptal edildi.', 4)
        cancelRound()
        return
      }
      if (r.opts && r.hosted)
        r.opts.seats.forEach((kind, seat) => {
          if (kind !== 'local') r.opts!.seats[seat] = present(seat) ? 'remote' : 'bot'
        })
      settle()
      if (r.round) return
      if (screen === 'lobby') lobby()
      else if (moved) {
        if (screen === 'pick') lobby()
        else if (screen === 'ready' || screen === 'final') show(screen)
        else if (screen === 'result' && r.last) showResult(r.last, r.message)
      } else crew()
      return
    }
    case 'lobby':
      follow(m)
      // The result is already on screen for anyone who played the round
      if (m.page !== 'result' || screen !== 'result') show(m.page)
      return
    case 'start':
      begin(m)
      return
    case 'state':
      if (m.seed === r.round?.seed) r.guest?.receive(m)
      return
    case 'end':
      conclude(m)
      return
    case 'input':
      if (m.k === 'ready') {
        r.loaded.add(m.s)
        crew()
      } else if (m.k === 'score') {
        if (m.seed === r.round?.seed && Number.isFinite(m.score)) r.reports.set(m.s, Math.max(0, Math.round(m.score)))
        settle()
      } else r.hosted?.receive(m.s, m)
      return
    case 'error':
      notice(m.message, 5)
  }
}
const present = (seat: number) => room!.players.some((p) => p.seat === seat && p.online)

function begin(start: Start) {
  const r = room!
  dropRound()
  r.round = start
  r.reports.clear()
  r.message = ''
  void prepare3D().then((supported) => {
    // The room may have moved on while the scenes were loading
    if (room !== r || r.round !== start) return
    if (!supported) {
      notice('Bu telefonda 3B sahneler açılamıyor.', 6)
      return
    }
    closeModal()
    if (r.you < 0 && !games[start.game].live) {
      viewport('ready', '<section class="panel"><h2>Tur sürüyor</h2><p>Oda dolu olduğu için izleyicisin. Sonuçlar birazdan burada.</p></section>')
      return
    }
    stopInputKeepingTilt()
    if (!app.querySelector('.intro')) ready()
    get('.intro').remove()
    visual = effects()
    if (games[start.game].live) {
      const me = Math.max(0, r.you)
      const seats = start.humans.map((human, seat) =>
        seat === r.you ? 'local' : human && present(seat) ? 'remote' : 'bot',
      )
      if (hosting()) {
        const fx = cues(me, seats, visual.fx)
        r.opts = { me, seats, names: start.names, only: fx.only }
        deal(start.seed, r.opts, fx.everyone)
        run = r.hosted = hostRun(scene, input, seats, start.seed, fx.take, r.link.send)
      } else {
        // The host plays every sound and burst for this seat, so the local copy stays quiet
        const quiet = { me, seats, names: start.names, only: () => mute }
        const ghost = game().create(random(start.seed), hard(), mute, quiet)
        deal(start.seed, quiet, mute)
        run = r.guest = guestRun(scene, r.you, visual.fx, r.link.send, ghost, r.link.trip)
      }
    } else {
      deal(start.seed)
      run = localRun(scene, input, () => (r.link.now() - start.at) / 1000)
    }
    hud()
    elapsed = 0
    wait = Math.max(0.001, (start.at - r.link.now()) / 1000)
    draw(0)
    loop()
  })
}
/** This device's match is over. Live rounds end for everyone, side-by-side rounds wait for the rest. */
function finishRound() {
  const r = room!
  const { scores, unit, message, teams } = scene.finish()
  if (r.hosted) {
    announce(scores, unit, teams)
    return
  }
  r.message = message
  stopInput()
  closeModal()
  modal('<h2>Süre doldu!</h2><p class="waiting">Arkadaşlarının puanları toplanıyor…</p>', '')
  if (!hosting()) {
    r.link.send({ t: 'input', k: 'score', seed: r.round!.seed, score: scores[0] })
    return
  }
  r.reports.set(r.you, scores[0])
  r.local = scores
  r.deadline = window.setTimeout(settle, 6000, true)
  settle()
}
/** Host only: once every present player has reported, merge their scores with this device's bots. */
function settle(late = false) {
  const r = room!
  if (!r.round || !r.local) return
  const waiting = r.round.humans.some((human, seat) => human && present(seat) && !r.reports.has(seat))
  if (waiting && !late) return
  const bots = r.local
  announce(
    r.round.humans.map((human, seat) => (human ? (r.reports.get(seat) ?? 0) : bots[seat || r.you])),
    scene.finish().unit,
  )
}
function announce(scores: number[], unit: string, teams = false) {
  const stars = awards(scores, teams)
  tally(stars)
  const end: End = { t: 'end', scores, stars, totals, wins, unit }
  room!.link.send(end)
  room!.link.send({ t: 'lobby', page: 'result', cup, hard: !!level, order, stage, totals, wins })
  conclude(end)
}
function conclude(end: End) {
  const r = room!
  if (end.cancel) {
    dropRound()
    lobby()
    return
  }
  r.last = end
  totals = end.totals
  wins = end.wins
  if (r.guest) r.guest.settle()
  if ((r.guest || r.hosted) && r.you >= 0) r.message = scene.finish().message
  dropRound()
  notice('')
  showResult(end, r.message)
}
async function share() {
  const url = inviteLink(room!.code)
  try {
    if (navigator.share) await navigator.share({ title: 'Rumble • Mahalle Kupası', text: 'Odama katıl!', url })
    else {
      await navigator.clipboard.writeText(url)
      notice('Davet linki kopyalandı.', 3)
    }
  } catch (err) {
    if ((err as Error).name !== 'AbortError') notice('Paylaşılamadı. Kodu söyle: ' + room!.code, 5)
  }
}

app.addEventListener('submit', (e) => e.preventDefault())
app.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLButtonElement>('[data-do]')
  if (!b) return
  // Fingers are still drumming when a round ends. A stray tap here would move the whole room on.
  if (room && screen === 'result' && performance.now() - resultAt < 900) return
  const a = b.dataset.do!
  enableSound()
  if (a !== 'sound') play('click')
  if (a.startsWith('game')) start(false, Number(a.slice(4)))
  if (a.startsWith('kick')) room!.link.send({ t: 'kick', seat: Number(a.slice(4)) })
  if (a.startsWith('length')) {
    cupLength = Number(a.slice(6))
    lobby()
  }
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
    case 'friends':
      friends()
      break
    case 'create':
      void request(createRoom, '')
      break
    case 'join':
    case 'accept': {
      const code =
        a === 'accept'
          ? (new URLSearchParams(location.search).get('oda') ?? '')
          : get<HTMLInputElement>('#code').value.trim()
      const tidy = code.toUpperCase()
      // An invite link also works for whoever is first to arrive, so only typed codes are checked
      void request(
        async () => (/^[A-HJ-NP-Z2-9]{6}$/.test(tidy) && (a === 'accept' || (await roomExists(tidy))) ? tidy : null),
        'Bu kodla açık bir oda yok. Kodu kontrol et.',
      )
      break
    }
    case 'share':
      void share()
      break
    case 'lobby':
      open('lobby')
      break
    case 'leave':
      leave()
      break
    case 'abort':
      closeModal()
      cancelRound()
      break
    case 'go': {
      if (b.dataset.failed) {
        notice(b.dataset.failed, 6)
        break
      }
      const humans = [0, 1, 2, 3].map(present)
      b.disabled = true
      room!.link.send({ t: 'start', game: order[stage], seed: newSeed(), hard: hard(), humans, names: labels() })
      break
    }
    case 'exit':
      if (room)
        modalOver(
          hosting()
            ? '<h2>Odaya dön?</h2><p>' +
                (cup ? 'Kupa yarıda kalır.' : 'Herkes odaya döner.') +
                '</p>' +
                button('lobby', 'Odaya Dön', Users, 'main') +
                button('leave', 'Odadan Çık', DoorOpen)
            : '<h2>Odadan çık?</h2><p>Aynı linkle geri dönebilirsin.</p>' + button('leave', 'Odadan Çık', DoorOpen, 'main'),
        )
      else if (cup && stage)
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
        '<h2>Mahalle Kupası</h2><p>Kırmızı bandanalı Kedi sensin. Üç bota karşı yarışıyorsun. Her oyundan önce kuralları göreceksin.</p><p>Arkadaşlarla Oyna dersen botların yerine en fazla üç arkadaşın geçer. Birincilik 2 yıldız, takım zaferi 4 yıldız getirir. Diğer mikro oyunlarda puan alırsan 1 yıldız kazanırsın.</p>' +
          button('close', 'Anladım', Play, 'main'),
        'close',
      )
      break
    case 'back':
      get('.ask').remove()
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
      loop()
      break
    case 'tilt': {
      if (b.getAttribute('aria-pressed') === 'true') {
        tilt.stop()
        b.setAttribute('aria-pressed', 'false')
        b.textContent = 'Eğerek oyna'
        break
      }
      const launch = get<HTMLButtonElement>('.intro .main')
      b.disabled = launch.disabled = true
      void tilt.start().then((granted) => {
        if (!b.isConnected) {
          tilt.stop()
          return
        }
        b.disabled = launch.disabled = false
        crew()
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
      run = localRun(scene, input)
      draw(0)
      loop()
      break
    case 'retry':
      open('ready')
      break
    case 'next':
      open(++stage === order.length ? 'final' : 'ready')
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
    run.touch('down', x, y)
  } else if (e.type === 'pointermove') run.touch('move', x, y)
  else {
    active = -1
    input.down = false
    run.touch(e.type === 'pointerup' ? 'up' : 'cancel', x, y)
  }
}
for (const event of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'] as const)
  app.addEventListener(event, handle)
document.addEventListener('visibilitychange', () => {
  void stayAwake()
  if (!room) {
    if (document.hidden) pause()
  } else if (screen === 'play') {
    if (document.hidden) letGo()
    setMusic(!document.hidden, false, game().id)
  }
})
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (screen === 'play') pause()
    else if (app.querySelector('.overlay')) get('.overlay button').click()
    else if (screen === 'pick') get('.bar .round').click()
  }
})

loadArt()
  .then(() => {
    const code = new URLSearchParams(location.search).get('oda')
    if (code && online) invite(code.toUpperCase())
    else home()
  })
  .catch(() => {
    app.innerHTML =
      '<section class="panel"><h2>Görseller yüklenemedi</h2><button class="btn main" data-do="reload">Tekrar Dene</button></section>'
  })
