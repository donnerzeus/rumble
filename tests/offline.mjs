import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    offline: true,
  })
  const failures = [],
    network = []
  page.on('request', (r) => {
    if (r.url().startsWith('http')) network.push(r.url())
  })
  page.on('pageerror', (err) => failures.push(err.message))
  await page.goto(new URL('../output/oyun/Rumble.html', import.meta.url).href)
  await page.waitForSelector('h1')
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: 'test-results/offline.png' })
  const click = (a) => page.locator('[data-do="' + a + '"]').tap()
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [375, 667],
    [390, 844],
    [430, 932],
  ]) {
    await page.setViewportSize({ width, height })
    await click('pick')
    await click('game3')
    await page.locator('.intro').evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
    const hud = await page.locator('.hud').boundingBox()
    const guide = await page.locator('.intro').boundingBox()
    const machine = await page.locator('.machine').boundingBox()
    assert.ok(
      guide.y >= hud.y + hud.height && guide.y + guide.height <= machine.y + machine.height,
      'intro at ' + width + ' ' + JSON.stringify({ guide, hud, machine }),
    )
    await click('exit')
    await click('home')
  }
  await click('cup')
  await click('play')
  await page.waitForFunction(() => Number(document.querySelector('#clock').textContent) < 14)
  await page.mouse.move(205, 601)
  await page.mouse.down()
  await page.mouse.move(260, 495, { steps: 12 })
  await page.mouse.up()
  await page.screenshot({ path: 'test-results/offline-live.png' })
  await page.waitForSelector('.score.me', { timeout: 20000 })
  assert.equal(await page.locator('.score').count(), 4)
  assert.deepEqual(failures, [])
  assert.deepEqual(network, [])
  console.log('Offline HTML, five portrait sizes, real-time match with no network requests OK')
} finally {
  await browser.close()
}
