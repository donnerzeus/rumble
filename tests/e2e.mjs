import { chromium } from 'playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'
const server = await preview({ preview: { host: '127.0.0.1', port: 4267, strictPort: true } })
const browser = await chromium.launch({ channel: 'chrome' })
const failures = []
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  })
  page.on('pageerror', (e) => failures.push(String(e)))
  page.on('console', (m) => {
    if (m.type() === 'error') failures.push(m.text())
  })
  await page.clock.install({ time: new Date(2026, 10, 1, 10) })
  await page.clock.pauseAt(new Date(2026, 10, 1, 10, 0, 2))
  await page.goto('http://127.0.0.1:4267')
  await page.evaluate(() => document.fonts.ready)
  const shot = (name) => page.screenshot({ path: 'test-results/' + name + '.png' })
  const tap = (name) => page.locator('[data-do="' + name + '"]').tap({ timeout: 3500 })
  const advance = (n) => page.clock.runFor(n)
  for (const [width, height] of [
    [320, 568],
    [360, 740],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1024, 768],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height })
    for (const target of ['cup', 'friends', 'pick', 'sound', 'help']) {
      const b = await page.locator('[data-do="' + target + '"]').boundingBox()
      assert.ok(
        b.x >= 0 &&
          b.y >= 0 &&
          b.x + b.width <= width + 1 &&
          b.y + b.height <= height + 1 &&
          b.height >= 44,
        'menu ' + width + ' ' + target,
      )
    }
    await shot('home-' + width)
    await tap('pick')
    assert.equal(await page.locator('.tile').count(), 24)
    await shot('picker-' + width)
    await tap('home')
  }
  const cdp = await page.context().newCDPSession(page)
  let rect
  async function finger(type, x = 0, y = 0) {
    const point = { x: rect.x + (x * rect.width) / 390, y: rect.y + (y * rect.height) / 676, id: 1 }
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touch' + type,
      touchPoints: type === 'End' ? [] : [point],
    })
  }
  const touch = async (x, y) => {
    await finger('Start', x, y)
    await finger('End')
  }
  const board = page.locator('#board')
  const score = page.locator('.score.me span')
  const scores = []
  const standings = new Map()
  await page.setViewportSize({ width: 390, height: 844 })
  await tap('help')
  await page.getByRole('button', { name: 'Anladım' }).tap()
  await tap('sound')
  await tap('sound')
  await tap('cup')
  for (let i = 0; i < 24; i++) {
    const width = [390, 360, 430, 390, 360, 430, 390, 360, 390, 360, 390, 390, 360, 390, 360, 390, 360, 390, 360, 390, 360, 390, 360, 430][i]
    await page.setViewportSize({ width, height: Math.round(width * 2.12) })
    const title = await page.locator('.intro h2').innerText()
    await shot('guide-' + i)
    await tap('play')
    rect = await board.boundingBox()
    assert.ok(Math.abs(rect.width / rect.height - 390 / 676) < 0.002, 'aspect ' + title)
    await advance(1490)
    if (i === 0) {
      await tap('pause')
      const v = await page.locator('#clock').innerText()
      await advance(1530)
      assert.equal(await page.locator('#clock').innerText(), v)
      await page.getByRole('button', { name: 'Devam Et' }).tap()
      for (let j = 0; j < 9; j++) {
        await finger('Start', 195, 521)
        await finger('Move', j % 2 ? 242 : 136, 449)
        await advance(265)
        await finger('End')
        await advance(1025)
        if (j === 0) await shot('game-' + i)
      }
    } else if (i === 1) {
      for (let r = 0; r < 3; r++) {
        const snap = await page.locator('.machine').screenshot()
        const ids = await page.evaluate(async (data) => {
          const img = new window.Image()
          img.src = 'data:image/png;base64,' + data
          await img.decode()
          const canvas = document.createElement('canvas')
          canvas.width = 780
          canvas.height = 1352
          const c = canvas.getContext('2d')
          c.drawImage(img, 0, 0, 780, 1352)
          const buf = c.getImageData(0, 0, 780, 1352).data
          function sample(x, y, scale) {
            const a = []
            for (let dy = -17; dy <= 17; dy += 2)
              for (let dx = -17; dx <= 17; dx += 2) {
                const p =
                  4 * (Math.round(2 * (x + dx * scale)) + 780 * Math.round(2 * (y + dy * scale)))
                a.push(buf[p], buf[p + 1], buf[p + 2])
              }
            return a
          }
          const produce = Array.from({ length: 9 }, (_, i) =>
            sample(86 + (i % 3) * 109, 240 + Math.floor(i / 3) * 109, 1.14),
          )
          return [160, 259].map((x) => {
            const req = sample(x, 138, 0.84)
            const diffs = produce.map((p) => p.reduce((v, n, j) => v + Math.abs(n - req[j]), 0))
            return diffs.indexOf(Math.min(...diffs))
          })
        }, snap.toString('base64'))
        if (!r) await shot('game-1')
        await advance(2630)
        for (const id of ids) {
          const x = (id % 3) - 1,
            y = Math.floor(id / 3) - 1
          const [a, b] = r === 0 ? [x, y] : r === 1 ? [-y, x] : [y, -x]
          await touch(195 + a * 109, 349 + b * 109)
          await advance(180)
        }
        await advance(2010)
      }
    } else if (i === 2) {
      for (let j = 0; j < 11; j++) {
        await finger('Start', 194, 595)
        await advance(j === 0 ? 594 : 486)
        if (!j) await shot('game-2')
        await finger('End')
        await advance(781)
      }
    } else if (i === 3) {
      await finger('Start', 195, 588)
      for (let j = 0; j < 61; j++) {
        const x = await board.evaluate((el) => {
          const ctx = el.getContext('2d'),
            p = ctx.getImageData(0, 1096, 780, 10).data
          let sum = 0,
            n = 0
          for (let k = 0; k < p.length; k += 4)
            if (p[k] < 135 && p[k + 1] > 230 && p[k + 2] < 166) {
              sum += (k / 4) % 780
              n++
            }
          return n ? sum / n / 2 : 195
        })
        await finger('Move', x, 591)
        await advance(100)
        if (j === 11) await shot('game-3')
      }
      await finger('End')
      if (!(await score.count())) await touch(200, 606)
    } else if (i === 4) {
      for (const d of [-1, 1]) {
        await finger('Start', 195, 510)
        await finger('Move', 195 + d * 8, 411)
        await advance(100)
        await finger('Move', 195 + d * 105, 273)
        await advance(100)
        await finger('End')
        await advance(432)
        if (d < 0) await shot('game-4')
        await advance(2868)
      }
      for (let n = 0; n < 2; n++) {
        await finger('Start', 195, 580)
        for (let j = 0; j < 52; j++) {
          const x = await board.evaluate((el) => {
            const c = el.getContext('2d'),
              image = c.getImageData(0, 390, 780, 650).data
            let count = 0,
              total = 0
            for (let k = 0; k < image.length; k += 4)
              if (image[k] === 255 && image[k + 1] === 187 && image[k + 2] === 19) {
                count++
                total += ((k / 4) % 780) / 2
              }
            return count ? total / count : 195
          })
          await finger('Move', x, 580)
          await advance(48)
        }
        await finger('End')
        await advance(1004)
      }
    } else if (i === 5) {
      await finger('Start', 195, 580)
      for (let j = 0; j < 252 && !(await score.count()); j++) {
        const hudAction = await board.evaluate((el) => {
          const c = el.getContext('2d')
          const pedal = c.getImageData(100, 1190, 1, 1).data
          if (pedal[0] > 230 && pedal[1] < 150) {
            // Read the #ff8566 "FREN! 52 km/sa" warning drawn on #board when approaching a speed bump > 52 km/sa
            const p = c.getImageData(120, 430, 540, 90).data
            let warn = 0
            for (let i = 0; i < p.length; i += 4)
              if (p[i] === 255 && p[i + 1] === 133 && p[i + 2] === 102) warn++
            return warn > 80 ? 102 : 289
          }
          return null
        })
        let x = hudAction
        if (x === null) {
          const snap = await page.locator('.machine').screenshot()
          x = await page.evaluate(async (data) => {
            const img = new window.Image()
            img.src = 'data:image/png;base64,' + data
            await img.decode()
            const canvas = document.createElement('canvas')
            canvas.width = 780
            canvas.height = 1352
            const c = canvas.getContext('2d')
            c.drawImage(img, 0, 0, 780, 1352)
            const p = c.getImageData(200, 350, 380, 260).data
            let count = 0,
              total = 0
            for (let i = p.length - 4; i >= 0; i -= 4)
              if (p[i] > 195 && p[i + 1] > 45 && p[i + 1] < 130 && p[i + 2] < 80) {
                count++
                total += 200 + ((i / 4) % 380)
                if (count === 900) break
              }
            return count > 70 ? (total / count / 2 > 195 ? 155 : 235) : 195
          }, snap.toString('base64'))
        }
        await finger('Move', x, 594)
        await advance(160)
        if (j === 11) await shot('game-5')
        if (j === 72) await shot('pedals')
      }
      await finger('End')
    } else if (i === 6) {
      // Köfte Ritmi: tap cleanly on each beat (tempo 0.94s, cues start at 1.88s)
      await advance(1780)
      for (let b = 0; b < 12 && !(await score.count()); b++) {
        await touch(195, 542)
        await advance(120)
        await touch(195, 542)
        if (b === 1) await shot('game-6')
        await advance(820)
      }
    } else if (i === 7) {
      // Bit Pazarı: open a crate then cash out safely across 3 rounds
      for (let r = 0; r < 3 && !(await score.count()); r++) {
        await advance(420)
        await touch(75 + (r % 3) * 120, 320)
        await advance(380)
        if (r === 0) await shot('game-7')
        await touch(195, 536)
        await advance(3220)
      }
    } else if (i === 8) {
      // Fenerci: sneak up the alley toward the top delivery gate
      await finger('Start', 195, 480)
      for (let step = 0; step < 30 && !(await score.count()); step++) {
        await finger('Move', step % 6 < 3 ? 165 : 225, 290)
        await advance(580)
        if (step === 2) await shot('game-8')
      }
      await finger('End')
    } else if (i === 9) {
      // Sıcak Taş!: circle cool tiles & hop over the sweeping bar
      for (let step = 0; step < 18 && !(await score.count()); step++) {
        await finger('Start', 195, 480)
        await finger('Move', 195 + Math.cos(step * 0.9) * 75, 430 + Math.sin(step * 0.9) * 65)
        await advance(650)
        if (step === 2) await shot('game-9')
        await finger('End')
        await advance(250)
      }
    } else if (i === 10) {
      // Peynir De!: sprint & shove toward center of Galata Square across 4 photo snaps
      for (let step = 0; step < 14 && !(await score.count()); step++) {
        await finger('Start', 195, 480)
        await finger('Move', 195 + Math.sin(step * 1.1) * 45, 440 + Math.cos(step * 1.1) * 45)
        await advance(650)
        if (step === 2) await shot('game-10')
        await finger('End')
        await advance(380)
      }
    } else if (i === 11) {
      // Tebeşir Savaşı: draw chalk loops out from bottom-left home and return to claim territory
      for (let loop = 0; loop < 6 && !(await score.count()); loop++) {
        await finger('Start', 195, 400)
        await finger('Move', 245, 400)
        await advance(550)
        if (loop === 0) await shot('game-11')
        await finger('Move', 245, 345)
        await advance(450)
        await finger('Move', 140, 345)
        await advance(450)
        await finger('Move', 140, 460)
        await advance(650)
        await finger('End')
        await advance(200)
      }
    } else if (i === 12) {
      // İskele Kapmaca: pick safe Vapur (+1) and mid Motor (+2) across 3 boat rounds
      for (let r = 0; r < 3 && !(await score.count()); r++) {
        await advance(450)
        await touch(r === 1 ? 195 : 322, 530)
        if (r === 0) await shot('game-12')
        await advance(4050)
      }
    } else if (i === 13) {
      // Misket Meydanı: pull back slingshot to aim toward golden center across 3 rounds
      for (let r = 0; r < 3 && !(await score.count()); r++) {
        await advance(300)
        await finger('Start', 195, 440)
        await finger('Move', 195, 515)
        await advance(500)
        if (r === 0) await shot('game-13')
        await finger('End')
        await advance(3700)
      }
    } else if (i === 14) {
      // Hortumu Bağla: tap 3D fire-hose pipes to rotate them toward the flame
      for (let step = 0; step < 18 && !(await score.count()); step++) {
        const col = step % 4
        const row = Math.floor(step / 4) % 4
        await touch(81 + col * 76, 230 + row * 76)
        if (step === 2) await shot('game-14')
        await advance(900)
      }
    } else if (i === 15) {
      // Dondurma Kulesi: drop swinging Maraş ice-cream scoops near the center of the cone
      for (let d = 0; d < 12 && !(await score.count()); d++) {
        await touch(195, 540)
        if (d === 1) await shot('game-15')
        await advance(1150)
      }
    } else if (i === 16) {
      // Halat Çekme: 2v2 rhythm-surge tug-of-war pulling Frog & Bunny toward the fountain!
      for (let p = 0; p < 28 && !(await score.count()); p++) {
        await touch(195, 540)
        if (p === 2) await shot('game-16')
        await advance(460)
      }
    } else if (i === 17) {
      // Trambolin Yıldızı: steer in mid-air & stomp to collect stars
      for (let s = 0; s < 16 && !(await score.count()); s++) {
        await finger('Start', 195, 420)
        await finger('Move', 195 + Math.cos(s * 1.1) * 75, 360 + Math.sin(s * 1.1) * 65)
        await advance(550)
        if (s === 2) await shot('game-17')
        await finger('End')
        await advance(280)
      }
    } else if (i === 18) {
      // Kapı Mı, Tuzak Mı?: dash across the 4-lane Bosphorus trapdoor bridge
      for (let s = 0; s < 22 && !(await score.count()); s++) {
        // Read the lane pads like a player: green is safe, gold is a hint, cream is untried, red is a trap
        const lane = await board.evaluate((el) => {
          const c = el.getContext('2d')
          const pads = [0, 1, 2, 3].map((l) =>
            [...c.getImageData((54 + l * 94 - 28) * 2, 530 * 2, 1, 1).data].slice(0, 3).join(),
          )
          const green = pads.indexOf('88,242,120')
          const hint = pads.indexOf('255,220,41')
          return green >= 0 ? green : hint >= 0 ? hint : pads.findIndex((p) => p !== '255,107,92')
        })
        await touch(54 + lane * 94, 540)
        if (s === 2) await shot('game-18')
        await advance(680)
      }
    } else if (i === 19) {
      // Çaydanlık Bomba!: sprint & dash-pass the whistling copper kettle
      for (let s = 0; s < 16 && !(await score.count()); s++) {
        await finger('Start', 195, 420)
        await finger('Move', 195 + Math.cos(s * 1.1) * 80, 360 + Math.sin(s * 1.1) * 80)
        await advance(600)
        if (s === 2) await shot('game-19')
        await finger('End')
        await advance(250)
      }
    } else if (i === 20) {
      // Sandal Yarışı: alternate Left & Right oars to race 360m on the Golden Horn!
      for (let s = 0; s < 38 && !(await score.count()); s++) {
        await touch(s % 2 === 0 ? 102 : 288, 540)
        if (s === 4) await shot('game-20')
        await advance(320)
      }
    } else if (i === 21) {
      // Karpuz Kes!: swipe horizontally across flying 3D fruit!
      for (let s = 0; s < 14 && !(await score.count()); s++) {
        const y = 260 + (s % 3) * 60
        await finger('Start', 50, y)
        await finger('Move', 195, y - 18)
        await advance(120)
        await finger('Move', 345, y)
        if (s === 2) await shot('game-21')
        await advance(120)
        await finger('End')
        await advance(680)
      }
    } else if (i === 22) {
      // Fırıldak Döner!: run on the spinning carnival wheel, collect gold coins & shove rivals!
      for (let s = 0; s < 15 && !(await score.count()); s++) {
        await finger('Start', 195, 420)
        await finger('Move', 195 + Math.cos(s * 1.0) * 65, 360 + Math.sin(s * 1.0) * 65)
        await advance(620)
        if (s === 2) await shot('game-22')
        await finger('End')
        await advance(280)
      }
    } else {
      // Kaptan Gaga 3-stage Boss Battle (Grand Finale #24)
      await finger('Start', 195, 440)
      for (let step = 0; step < 26 && !(await score.count()); step++) {
        await finger('Move', 195 + Math.sin(step * 0.9) * 95, 360 + Math.cos(step * 0.8) * 75)
        await advance(760)
        if (step === 2) await shot('game-23')
      }
      await finger('End')
      for (let k = 0; k < 12 && !(await score.count()); k++) {
        await touch(195, 240)
        if (k === 1) await shot('game-23-boss')
        await advance(850)
      }
    }
    if (!(await score.count())) await advance(4200)
    await score.waitFor({ timeout: 2500 })
    const achieved = parseInt(await score.innerText())
    scores.push(achieved)
    const rows = await page
      .locator('.score')
      .evaluateAll((list) =>
        list.map((row) => [
          row.querySelector('b').textContent,
          Number(row.querySelector('strong').textContent),
        ]),
      )
    for (const [name, stars] of rows) {
      const points = standings.get(name) ?? { name, total: 0, wins: 0 }
      points.total += stars
      points.wins += Number(stars >= 2)
      standings.set(name, points)
    }
    console.log(title, achieved, await page.locator('.panel p').innerText())
    await shot('results-' + i)
    await tap('next')
  }
  await shot('podium')
  const first = [...standings.values()].sort((a, b) => b.total - a.total || b.wins - a.wins)[0]
  const leaders = [...standings.values()]
    .filter((x) => x.total === first.total && x.wins === first.wins)
    .map((x) => x.name)
  const displayed = await page
    .locator('.champ canvas')
    .evaluateAll((els) => els.map((el) => el.getAttribute('aria-label')))
  assert.deepEqual(displayed.sort(), leaders.sort())
  console.log('Kürsü', displayed.join(', '), first.total)
  assert.equal(await page.locator('.podium .score').count(), 4)
  await tap('home')
  await page.reload()
  await page.locator('.record').waitFor()
  await tap('pick')
  await tap('game3')
  await cdp.send('DeviceOrientation.setDeviceOrientationOverride', { alpha: 0, beta: 0, gamma: 0 })
  await tap('tilt')
  await page.locator('.tilt:enabled').waitFor()
  assert.equal(await page.locator('.tilt').getAttribute('aria-pressed'), 'true')
  await tap('play')
  await advance(1530)
  await page.evaluate(() => {
    window.tiltReading = new Promise((resolve) => {
      const onAngle = (e) => {
        if (e.gamma === 16) {
          window.removeEventListener('deviceorientation', onAngle)
          resolve(e.gamma)
        }
      }
      window.addEventListener('deviceorientation', onAngle)
    })
  })
  await cdp.send('DeviceOrientation.setDeviceOrientationOverride', { alpha: 0, beta: 0, gamma: 16 })
  assert.equal(await page.evaluate(() => window.tiltReading), 16)
  await advance(320)
  assert.ok(
    await board.evaluate((el) => {
      const c = el.getContext('2d')
      const data = c.getImageData(510, 1174, 202, 12).data
      return data.some((v, i) => i % 4 === 0 && v === 255 && data[i + 1] === 220 && data[i + 2] === 41)
    }),
    'tilt moves the yellow tray marker',
  )
  await tap('pause')
  await page.getByRole('button', { name: 'Ana Menü' }).tap()
  await cdp.send('DeviceOrientation.clearDeviceOrientationOverride')
  await tap('pick')
  await tap('level1')
  await tap('game1')
  await tap('play')
  await advance(16700)
  assert.equal(parseInt(await score.innerText()), 0)
  await tap('retry')
  await tap('exit')
  await tap('home')
  assert.deepEqual(failures, [])
  assert.equal(scores[1], 12, 'all rotated orders')
  assert.ok(scores[2] >= 2, 'roof landing')
  assert.ok(scores[3] > 0 && scores[3] <= 50, 'tea stop')
  assert.ok(scores[4] > 0, 'shot or save')
  assert.ok(scores[5] >= 1700, 'role switch')
  assert.ok(scores[6] >= 2, 'kofte rhythm')
  assert.ok(scores[9] >= 8, 'hot stones survival')
  assert.ok(scores[11] >= 3, 'chalk territory')
  assert.ok(scores[12] >= 2, 'pier bluff')
  assert.ok(scores[16] >= 100, 'tug of war team')
  assert.ok(scores[18] >= 4, 'bridge dash')
  assert.ok(scores[20] >= 140, 'rowing race')
  assert.ok(scores[22] >= 4, 'spinning wheel')
  assert.ok(scores[23] >= 1, 'boss finale')
  console.log('E2E OK', scores)
} finally {
  await browser.close()
  await server.close()
}
