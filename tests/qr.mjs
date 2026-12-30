import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import jsQR from 'jsqr'

const url = process.argv[2]
assert.ok(url)
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await desktop.goto(url)
  await desktop.locator('button.qr').click()
  const pixels = await desktop.locator('.code svg').evaluate(async (svg) => {
    const img = document.createElement('img')
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.outerHTML)
    await img.decode()
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 300
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0, 300, 300)
    return [...ctx.getImageData(0, 0, 300, 300).data]
  })
  const decoded = jsQR(Uint8ClampedArray.from(pixels), 300, 300)
  assert.equal(decoded?.data, url)
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  await mobile.goto(decoded.data)
  await mobile.tap('[data-do=cup]')
  await mobile.locator('#poster').waitFor()
  await mobile.tap('[data-do=play]')
  await mobile.waitForFunction(() => Number(document.querySelector('#clock').textContent) < 14)
  console.log('QR decoded and opened on mobile viewport:', decoded.data)
} finally {
  await browser.close()
}
