import { chromium } from 'playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const server = await preview({ preview: { host: '127.0.0.1', port: 4273, strictPort: true } })
const browser = await chromium.launch({ channel: 'chrome' })
const url = 'http://127.0.0.1:4273/'
try {
  const page = await browser.newPage({ isMobile: true, hasTouch: true })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  await page.goto(url)
  const tap = (name) => page.locator('[data-do="' + name + '"]').tap()
  await tap('pick')
  assert.equal(await page.locator('[data-three]').count(), 24)
  assert.ok(
    !(await page.evaluate(() =>
      window.performance.getEntriesByType('resource').some((r) => /(scenes|three-core)-/.test(r.name)),
    )),
  )
  const cases = [
    [0, 360, 640, 14],
    [1, 390, 844, 15],
    [2, 390, 844, 15],
    [3, 360, 640, 15],
    [4, 430, 932, 14],
    [5, 430, 932, 40],
    [6, 390, 844, 14],
    [7, 360, 640, 12],
    [8, 390, 844, 18],
    [9, 360, 640, 16],
    [10, 390, 844, 14],
    [11, 390, 844, 16],
    [12, 360, 640, 14],
    [13, 390, 844, 14],
    [14, 360, 640, 18],
    [15, 390, 844, 15],
    [16, 360, 640, 14],
    [17, 390, 844, 15],
    [18, 360, 640, 16],
    [19, 390, 844, 16],
    [20, 360, 640, 14],
    [21, 390, 844, 15],
    [22, 360, 640, 16],
    [23, 430, 932, 30],
  ]
  for (const [id, width, height, start] of cases) {
    await page.setViewportSize({ width, height })
    const tile = page.locator('[data-do="game' + id + '"]')
    await tile.scrollIntoViewIfNeeded()
    await tile.tap()
    await tap('play')
    const surface = page.locator('.machine canvas.arena')
    assert.equal(await surface.count(), 1)
    assert.deepEqual(await surface.boundingBox(), await page.locator('#board').boundingBox())
    await page.waitForFunction(
      (s) => Number(document.querySelector('#clock').textContent) < s,
      start,
    )
    const bytes = await page
      .locator('.machine')
      .screenshot({ path: 'test-results/3d-game-' + id + '-' + width + '.png' })
    const b64 = bytes.toString('base64')
    if (id === 1) {
      // Verify 3D wooden crates and colorful 3D produce are rendered on the bazaar turntable.
      const colorful = await page.evaluate(async (data) => {
        const img = new window.Image()
        img.src = 'data:image/png;base64,' + data
        await img.decode()
        const canvas = document.createElement('canvas')
        canvas.width = 390
        canvas.height = 676
        const c = canvas.getContext('2d')
        c.drawImage(img, 0, 0, 390, 676)
        const pixels = c.getImageData(40, 200, 310, 310).data
        let vivid = 0
        for (let i = 0; i < pixels.length; i += 4) {
          const max = Math.max(pixels[i], pixels[i + 1], pixels[i + 2])
          const min = Math.min(pixels[i], pixels[i + 1], pixels[i + 2])
          if (max - min > 70) vivid++
        }
        return vivid
      }, b64)
      assert.ok(colorful > 8000, '3D bazaar produce visible: ' + colorful)
    }
    if (id === 3) {
      // Verify 3D tea glasses & Bosphorus windshield view are rendered.
      const teaPixels = await page.evaluate(async (data) => {
        const img = new window.Image()
        img.src = 'data:image/png;base64,' + data
        await img.decode()
        const canvas = document.createElement('canvas')
        canvas.width = 390
        canvas.height = 676
        const c = canvas.getContext('2d')
        c.drawImage(img, 0, 0, 390, 676)
        const sky = c.getImageData(40, 170, 310, 80).data
        let blue = 0
        for (let i = 0; i < sky.length; i += 4) if (sky[i + 2] > 180 && sky[i + 1] > 140) blue++
        const mid = c.getImageData(60, 290, 270, 130).data
        let amber = 0
        for (let i = 0; i < mid.length; i += 4)
          if (mid[i] > 120 && mid[i] > mid[i + 1] + 20 && mid[i + 2] < 110) amber++
        return { blue, amber }
      }, b64)
      assert.ok(teaPixels.blue > 1500 && teaPixels.amber > 2000, '3D teabus visible: ' + JSON.stringify(teaPixels))
    }
    if (id === 4) {
      // The ball's yellow tracking star alone is still visible if the 3D ball sinks into the field.
      const white = await page.evaluate(async (data) => {
        const img = new window.Image()
        img.src = 'data:image/png;base64,' + data
        await img.decode()
        const canvas = document.createElement('canvas')
        canvas.width = 390
        canvas.height = 676
        const c = canvas.getContext('2d')
        c.drawImage(img, 0, 0, 390, 676)
        const pixels = c.getImageData(164, 465, 62, 62).data
        let count = 0
        for (let i = 0; i < pixels.length; i += 4)
          if (pixels[i] > 170 && pixels[i + 1] > 170 && pixels[i + 2] > 170) count++
        return count
      }, b64)
      assert.ok(white > 300, 'white leather visible above the pitch: ' + white)
      console.log('Ball pixels', white)
    }
    if (id === 5) {
      // Verify 3D yellow dolmuş and coastal road are visible.
      const roadPixels = await page.evaluate(async (data) => {
        const img = new window.Image()
        img.src = 'data:image/png;base64,' + data
        await img.decode()
        const canvas = document.createElement('canvas')
        canvas.width = 390
        canvas.height = 676
        const c = canvas.getContext('2d')
        c.drawImage(img, 0, 0, 390, 676)
        const mid = c.getImageData(60, 300, 270, 190).data
        let yellow = 0
        for (let i = 0; i < mid.length; i += 4)
          if (mid[i] > 185 && mid[i + 1] > 140 && mid[i + 2] < 110) yellow++
        return yellow
      }, b64)
      assert.ok(roadPixels > 800, '3D yellow dolmuş visible: ' + roadPixels)
    }
    const info = await surface.evaluate(async (canvas) => {
      const gl = canvas.getContext('webgl2')
      window.rumbleCanvas ??= canvas
      const times = []
      for (let i = 0; i < 61; i++)
        times.push(await new Promise((resolve) => window.requestAnimationFrame(resolve)))
      return {
        fps: Math.round(60000 / (times.at(-1) - times[0])),
        live: !gl.isContextLost(),
        error: gl.getError(),
        same: canvas === window.rumbleCanvas,
      }
    })
    console.log('game ' + id, width, info)
    assert.ok(info.live && info.same && !info.error)
    await tap('pause')
    await tap('retry')
    await tap('play')
    assert.equal(await surface.evaluate((el) => el === window.rumbleCanvas), true)
    await tap('pause')
    await page.getByRole('button', { name: 'Ana Menü' }).tap()
    assert.equal(await surface.count(), 0)
    await tap('pick')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
