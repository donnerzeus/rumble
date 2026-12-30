// Real browsers in real rooms. Starts its own room server (wrangler) and serves the built game.
import { chromium } from 'playwright'
import { preview } from 'vite'
import { spawn } from 'node:child_process'
import assert from 'node:assert/strict'

const target = process.argv[2]
const local = 'http://127.0.0.1:4281/'
let worker, server
if (!target) {
  worker = spawn('npx', ['wrangler', 'dev', '--port', '8789'], {
    cwd: new URL('../server', import.meta.url).pathname,
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
    stdio: 'ignore',
    detached: true,
  })
  const up = async () => (await fetch('http://localhost:8789/api/oda', { method: 'POST' }).catch(() => null))?.ok
  for (let i = 0; !(await up()); i++) {
    assert.ok(i < 80, 'room server did not start')
    await new Promise((r) => setTimeout(r, 250))
  }
  const proxy = { '/api': 'http://localhost:8789', '/ws': { target: 'ws://localhost:8789', ws: true } }
  server = await preview({ preview: { host: '127.0.0.1', port: 4281, strictPort: true, proxy } })
}
const base = target ?? local
const browser = await chromium.launch({ channel: 'chrome' })
const failures = []
const phones = []

async function phone(name, url = base) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  const page = await context.newPage()
  page.on('pageerror', (e) => failures.push(name + ': ' + e))
  page.on('console', (m) => m.type() === 'error' && failures.push(name + ': ' + m.text()))
  const p = { name, page, context, states: [], sent: [] }
  page.on('websocket', (ws) => {
    ws.on('framereceived', ({ payload }) => {
      const m = JSON.parse(payload)
      if (m.t === 'state') p.states.push({ ...m, size: payload.length })
    })
    ws.on('framesent', ({ payload }) => {
      const m = JSON.parse(payload)
      if (m.t !== 'ping') p.sent.push(m)
    })
  })
  p.tap = (id) => page.locator(`[data-do="${id}"]`).last().tap({ timeout: 15000 })
  p.see = (q, timeout = 15000) => page.locator(q).first().waitFor({ timeout })
  p.shot = (file) => page.screenshot({ path: 'test-results/oda-' + file + '.png' })
  p.rows = () =>
    page.locator('.score').evaluateAll((els) =>
      els.map((el) => [el.querySelector('b').textContent, el.querySelector('span').textContent.trim(), el.querySelector('strong')?.textContent]),
    )
  phones.push(p)
  await page.goto(url)
  return p
}
async function create(name) {
  const p = await phone(name)
  await p.tap('friends')
  await p.page.fill('#name', name)
  await p.tap('create')
  await p.see('.room-code')
  p.code = await p.page.locator('.room-code').innerText()
  return p
}
async function joinLink(name, code) {
  const p = await phone(name, base + '?oda=' + code)
  await p.page.fill('#name', name)
  await p.tap('accept')
  await p.see('.seats')
  return p
}
async function launch(host, all, id) {
  await host.tap('game' + id)
  await start(host, all)
}
async function start(host, all) {
  await host.page.waitForFunction(
    (n) => document.querySelector('.intro .main span')?.textContent.includes(`${n}/${n}`),
    all.length,
    { timeout: 20000 },
  )
  for (const p of all) p.states.length = p.sent.length = 0
  await host.tap('go')
  await Promise.all(all.map((p) => p.see('#clock')))
}
/** Drags like a player until the result appears. Everyone moves differently. */
async function play(p, k, tapping = false) {
  const cdp = await p.page.context().newCDPSession(p.page)
  const rect = await p.page.locator('#board').boundingBox()
  const send = (type, x = 0, y = 0) =>
    cdp.send('Input.dispatchTouchEvent', {
      type: 'touch' + type,
      touchPoints: type === 'End' ? [] : [{ x: rect.x + (x * rect.width) / 390, y: rect.y + (y * rect.height) / 676, id: 1 }],
    })
  for (let i = 0; i < 400 && !(await p.page.locator('.overlay').count()); i++) {
    if (tapping) {
      await send('Start', i % 2 ? 288 : 102, 540)
      await send('End')
      await p.page.waitForTimeout(170 + k * 40)
    } else {
      await send('Start', 195, 420)
      for (let j = 0; j < 6; j++) {
        await send('Move', 195 + 80 * Math.cos(i + k * 2 + j / 4), 420 + 80 * Math.sin(i + k * 2 + j / 4))
        await p.page.waitForTimeout(70)
      }
      await send('End')
      await p.page.waitForTimeout(120)
    }
  }
}
async function sameResult(all, label) {
  await Promise.all(all.map((p) => p.see('.scores .score', 30000)))
  const [first, ...rest] = await Promise.all(all.map((p) => p.rows()))
  for (const r of rest) assert.deepEqual(r, first, label)
  for (const p of all) assert.ok(first.some(([n]) => n === p.name), label + ' lists ' + p.name)
  assert.equal(first.length, 4)
  console.log(label, JSON.stringify(first))
  // Buttons stay locked for a moment so that fingers still tapping don't press them
  await all[0].page.waitForTimeout(1000)
  return first
}
const gaps = (p) => {
  const xs = p.states.map((s) => s.x)
  return xs.length / (xs.at(-1) - xs[0])
}

/** Three friends, contact games, a cup and a late joiner. */
async function contact() {
  const evil = '<b>Ece</b>'
  const host = await create('Barış')
  const [erva, ece] = await Promise.all([joinLink('Erva', host.code), joinLink(evil, host.code)])
  const all = [host, erva, ece]
  await host.page.waitForFunction(() => document.querySelectorAll('.seat:not(.empty)').length === 3)
  assert.equal(await host.page.locator('.seat b b').count(), 0, 'names are not markup')
  await host.shot('lobi')
  await erva.shot('lobi-misafir')
  assert.equal(await erva.page.locator('[data-do=cup]').count(), 0, 'guests have no start button')
  await host.tap('pick')
  await host.shot('secim')
  await launch(host, all, 0)
  await Promise.all([play(host, 0), play(erva, 1), play(ece, 2), host.page.waitForTimeout(7000).then(() => Promise.all(all.map((p, i) => p.shot('duba-' + i))))])
  await sameResult(all, 'Duba')
  await erva.shot('duba-sonuc')
  const rate = gaps(erva)
  assert.ok(rate > 13 && rate < 21, 'state rate ' + rate)
  assert.ok(Math.max(...erva.states.map((s) => s.size)) < 4096)
  const moves = erva.sent.filter((m) => m.k === 'move').length
  assert.ok(moves > 20 && moves < 16 * 32, 'input rate ' + moves)
  const seat = (s, i) => s.n.slice(1 + i * 4, 3 + i * 4).join()
  for (const i of [0, 1, 2]) assert.ok(new Set(erva.states.map((s) => seat(s, i))).size > 60, 'seat moves ' + i)
  assert.ok(erva.states.some((s) => s.e.some((e) => e[1] === 1)), 'guest gets own cues')
  await host.tap('pick')
  await launch(host, all, 19)
  await Promise.all([...all.map((p, i) => play(p, i)), erva.page.waitForTimeout(6500).then(() => erva.shot('caydanlik'))])
  await sameResult(all, 'Çaydanlık')

}
/** The host disappears mid-match: the round is dropped and the next friend can run the room. */
async function handover() {
  const host = await create('Oya')
  const erva = await joinLink('Erva', host.code)
  const ece = await joinLink('Ece', host.code)
  const all = [host, erva, ece]
  await host.tap('pick')
  await launch(host, all, 9)
  await erva.page.waitForTimeout(4500)
  await host.context.close()
  await erva.see('.lobby [data-do=cup]')
  await ece.see('.lobby .waiting')
  await erva.shot('devir')
  await erva.page.waitForTimeout(300)
  await erva.tap('pick')
  await launch(erva, [erva, ece], 10)
  await Promise.all([play(erva, 0), play(ece, 1)])
  await sameResult([erva, ece], 'Devirden sonra Peynir De')
}
/** Two friends, turn-taking games, a reload in the middle and side-by-side rounds. */
async function races() {
  const host = await create('Ali')
  const guest = await phone('Can')
  await guest.tap('friends')
  await guest.page.fill('#name', 'Can')
  await guest.page.fill('#code', 'ZZZZZZ')
  await guest.tap('join')
  await guest.page.locator('.problem', { hasText: 'açık bir oda yok' }).waitFor()
  await guest.page.fill('#code', host.code.toLowerCase())
  await guest.tap('join')
  await guest.see('.seats')
  const all = [host, guest]
  await host.tap('pick')
  await launch(host, all, 20)
  await Promise.all([play(host, 1, true), play(guest, 0, true), guest.page.waitForTimeout(6000).then(() => guest.shot('sandal'))])
  const row = await sameResult(all, 'Sandal')
  assert.ok(row.every(([n, s]) => !['Ali', 'Can'].includes(n) || parseInt(s) > 100), 'both rowed')
  await host.tap('pick')
  await launch(host, all, 16)
  await Promise.all([play(host, 0, true), play(guest, 1, true), guest.page.waitForTimeout(5000).then(() => guest.shot('halat'))])
  await sameResult(all, 'Halat')

}
/** Reloading mid-match and side-by-side rounds. */
async function returning() {
  const host = await create('Ali')
  const guest = await joinLink('Can', host.code)
  const all = [host, guest]
  // A guest who reloads during a live match gets the same seat and the running match back
  await host.tap('pick')
  await launch(host, all, 22)
  await guest.page.waitForTimeout(5000)
  await guest.page.reload()
  await guest.tap('accept')
  await guest.see('#clock')
  await Promise.all(all.map((p, i) => play(p, i)))
  await sameResult(all, 'Fırıldak')

  // Side by side: everyone plays alone with the same seed, and the host merges the scores
  await host.tap('pick')
  await launch(host, all, 15)
  await Promise.all([play(host, 0, true), guest.page.waitForTimeout(6000).then(() => guest.shot('yedek'))])
  const merged = await sameResult(all, 'Dondurma (yan yana)')
  assert.equal(host.states.length + guest.states.length, 0, 'no snapshots in side-by-side rounds')
  const own = guest.sent.find((m) => m.k === 'score').score
  assert.ok(merged.some(([n, s]) => n === 'Can' && parseInt(s) === own))
}
/** The two newest contact games. */
async function bounce() {
  const host = await create('Nil')
  const guest = await joinLink('Mert', host.code)
  const all = [host, guest]
  for (const [id, label] of [[17, 'Trambolin'], [13, 'Misket']]) {
    await host.tap('pick')
    await launch(host, all, id)
    await Promise.all([...all.map((p, i) => play(p, i)), guest.page.waitForTimeout(4600).then(() => guest.shot(label.toLowerCase()))])
    await sameResult(all, label)
    assert.ok(guest.states.length > 150 && guest.states.at(-1).a[1] > 20, label + ' confirms touches')
  }
}
/** A cup with a full room and a fifth phone watching. */
async function cup() {
  const host = await create('Ada')
  const guests = []
  for (const n of ['Efe', 'Su', 'Ege']) guests.push(await joinLink(n, host.code))
  const watcher = await phone('İzleyen', base + '?oda=' + host.code)
  await watcher.tap('accept')
  await watcher.page.locator('.notice', { hasText: 'izleyici' }).waitFor()
  const all = [host, ...guests]
  assert.equal(await host.page.locator('.seat:not(.empty)').count(), 4)
  await host.tap('cup')
  await start(host, all)
  await Promise.all(all.map((p, i) => play(p, i)))
  const rows = await sameResult([...all], 'Kupa 1. tur')
  await watcher.see('.scores .score')
  assert.ok(['+2', '+4'].includes(rows[0][2]) || rows.every((r) => r[2] === '+0'))
  await host.shot('kupa-sonuc')
  await host.tap('next')
  await Promise.all(all.map((p) => p.page.locator('.hud', { hasText: 'TUR 2 / 6' }).waitFor()))
  await guests[0].shot('kupa-tanitim')
  await host.tap('exit')
  await host.tap('lobby')
  await guests[2].see('.lobby')
  // Removed players land on the menu and their seat goes back to a bot
  await host.tap('kick3')
  await guests[2].see('[data-do=friends]')
  await host.page.waitForFunction(() => document.querySelectorAll('.seat:not(.empty)').length === 3)
}
/** A whole short cup through to the podium. Takes minutes, so it only runs when asked for: ONLY=whole */
async function whole() {
  const host = await create('Ayla')
  const guest = await joinLink('Kaan', host.code)
  const all = [host, guest]
  const sum = new Map()
  await host.tap('cup')
  for (let i = 1; i <= 6; i++) {
    await Promise.all(all.map((p) => p.page.locator('.hud', { hasText: `TUR ${i} / 6` }).waitFor()))
    const title = await host.page.locator('.intro h2').innerText()
    await start(host, all)
    await Promise.all(all.map((p, k) => play(p, k)))
    for (const [n, , stars] of await sameResult(all, i + ' ' + title)) sum.set(n, (sum.get(n) ?? 0) + Number(stars))
    await host.tap('next')
  }
  await Promise.all(all.map((p) => p.see('.podium .score')))
  const finals = await Promise.all(all.map((p) => p.rows()))
  assert.deepEqual(finals[0], finals[1])
  for (const [n, total] of finals[0]) assert.equal(parseInt(total), sum.get(n), n)
  await guest.shot('kursu')
  console.log('Kürsü', JSON.stringify(finals[0]))
}
try {
  const chosen = process.env.ONLY
  const runs = { contact, handover, races, returning, bounce, cup, whole }
  const results = await Promise.allSettled(
    Object.entries(runs).filter(([k]) => (chosen ? k === chosen : k !== 'whole')).map(([k, f]) => f().then(() => console.log(k, 'OK'), (e) => { throw new Error(k + ': ' + e.stack) })),
  )
  if (results.some((r) => r.status === 'rejected'))
    await Promise.all(phones.map((p, i) => p.shot('hata-' + i + '-' + p.name.replace(/\W/g, '')).catch(() => {})))
  for (const r of results) if (r.status === 'rejected') console.error(r.reason.message)
  assert.ok(results.every((r) => r.status === 'fulfilled'))
  assert.deepEqual(failures, [])
  console.log('Oda testleri OK')
} finally {
  await browser.close()
  await server?.close()
  if (worker) process.kill(-worker.pid)
}
