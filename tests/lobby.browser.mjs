import test from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { games, source, actions } from '../src/catalog/games.ts'

test('production lobby', { timeout: 60000 }, async t => {
  const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
  t.after(() => server.close())
  const browser = await chromium.launch()
  t.after(() => browser.close())
  const url = server.resolvedUrls.local[0]
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  page.setDefaultTimeout(4000)
  await page.goto(url)
  const focused = selector => page.evaluate(s => document.activeElement.matches(s), selector)
  const press = key => page.keyboard.press(key)
  for (const selector of ['.skip', '[data-filter="All games"]', '[data-filter=Browser]', '[data-filter=Desktop]', '#pick']) {
    await press('Tab')
    assert.ok(await focused(selector), selector)
  }
  assert.equal(await page.locator('.cabinet').count(), games.length)
  assert.ok(await page.locator('img').evaluateAll(images => images.every(i => i.naturalWidth > 0)))
  for (const game of games) {
    await press('Tab')
    const selector = '[data-slug="' + game.slug + '"]'
    assert.ok(await focused(selector))
    const scroll = await page.evaluate(() => scrollY)
    await press('Enter')
    assert.ok(await focused('#close'))
    assert.equal(await page.textContent('#title'), game.title)
    assert.equal(await page.textContent('#hook'), game.hook)
    assert.equal(await page.getAttribute('#repo', 'href'), source(game))
    assert.deepEqual(await page.locator('#builds a').evaluateAll(links =>
      links.map(a => ({ label: a.textContent, href: a.href }))), actions(game))
    await press('Escape')
    assert.ok(await focused(selector))
    assert.equal(await page.evaluate(() => scrollY), scroll)
  }
  for (const target of ['Desktop', 'Browser']) {
    await page.click('[data-filter=' + target + ']')
    const selection = games.filter(g => g.target === target)
    assert.equal(await page.locator('.cabinet').count(), selection.length)
    let last
    for (let i = 0; i < 3; i++) {
      await page.click('#pick')
      const title = await page.textContent('#title')
      assert.ok(selection.some(g => g.title === title))
      assert.notEqual(title, last)
      last = title
      await page.click('#close')
      assert.ok(await focused('#pick'))
    }
  }
  // Exercise browser Back without sending test traffic to a real game.
  await page.route('https://heist.kodade.com/', route => route.fulfill({ body: 'Game' }))
  await page.click('[data-slug=neon-heist]')
  await page.click('#builds a')
  await page.waitForURL('https://heist.kodade.com/')
  await page.goBack()
  await page.waitForSelector('.cabinet')
  await page.waitForSelector('#history button')
  await page.reload()
  assert.equal(await page.textContent('#history button'), 'Neon Heist')
  await page.click('#history button')
  assert.match(await page.textContent('#records'), /this browser/)
  await press('Escape')
  await page.click('#clear')
  await page.reload()
  assert.equal(await page.isVisible('#recent'), false)

  const phone = await browser.newPage({ viewport: { width: 320, height: 568 }, hasTouch: true })
  phone.setDefaultTimeout(4000)
  await phone.route('**/cabinets/rebound-reactor.*', route => route.abort())
  await phone.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Disabled', 'SecurityError') },
  }))
  await phone.goto(url)
  assert.equal(await phone.locator('.sign').first().textContent(), games[0].title)
  assert.equal(await phone.textContent('.screen.missing'), games[0].title)
  await phone.tap('.screen.missing')
  await phone.waitForSelector('#poster.missing')
  assert.ok(await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
    document.querySelector('dialog').scrollWidth <= document.querySelector('dialog').clientWidth))
  await phone.touchscreen.tap(3, 3)
  await phone.waitForSelector('dialog', { state: 'hidden' })
  await phone.route('https://echo.kodade.com/', route => route.fulfill({ body: 'Game' }))
  await phone.tap('[data-slug=eight-second-echo]')
  await phone.tap('#builds a')
  await phone.waitForURL('https://echo.kodade.com/')

  const offline = await browser.newPage({ reducedMotion: 'reduce', hasTouch: true })
  offline.setDefaultTimeout(5000)
  await offline.goto(url)
  await offline.evaluate(() => navigator.serviceWorker.ready.then(() => true))
  await offline.context().setOffline(true)
  await offline.reload()
  assert.equal(await offline.locator('.cabinet').count(), 11)
  assert.ok(await offline.locator('img').evaluateAll(images => images.every(i => i.naturalWidth)))
  for (const width of [320, 375, 420, 665, 666, 815, 816, 1120, 1121, 1440]) {
    await offline.setViewportSize({ width, height: 600 })
    assert.ok(await offline.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width))
    const columns = await offline.locator('#games').evaluate(el =>
      getComputedStyle(el).gridTemplateColumns.split(' ').length)
    assert.equal(columns, width > 1120 ? 4 : width >= 816 ? 3 : 2)
  }
  await offline.keyboard.press('Tab')
  await offline.focus('.cabinet')
  const motion = await offline.locator('.cabinet').first().evaluate(el =>
    [getComputedStyle(el).transform, getComputedStyle(el).transitionDuration])
  assert.deepEqual(motion, ['none', '0s'])
  await offline.setViewportSize({ width: 667, height: 375 })
  await offline.tap('[data-filter=Desktop]')
  await offline.tap('[data-slug=mud-county]')
  assert.equal(await offline.locator('#builds a').count(), 3)
  await offline.locator('#repo').scrollIntoViewIfNeeded()
  assert.ok(await offline.locator('#close').evaluate(el => el.getBoundingClientRect().top >= 0))
  await offline.tap('#close')
  assert.ok(await offline.evaluate(() => document.activeElement.dataset.slug === 'mud-county'))
})
