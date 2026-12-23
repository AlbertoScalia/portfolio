import { chromium, firefox, webkit } from 'playwright'
import { strict as assert } from 'node:assert'
import { pages, config } from '../.ssr/render.mjs'
import { server } from './server.mjs'
const { app, base } = await server()
const engines = { chromium, firefox, webkit }
const run = async (name) => {
  const engine = engines[name]
  const browser = await engine.launch({
    executablePath: process.env[name.toUpperCase() + '_PATH'] || undefined,
  })
  const errors = []
  const violations = []
  try {
    console.log(name, browser.version())
    const pg = await browser.newPage()
    pg.setDefaultTimeout(7500)
    pg.on('pageerror', (e) => errors.push(pg.url() + ' ' + e.message))
    pg.on('console', (m) => {
      if (m.type() === 'error' && !/404|400|503/.test(m.text())) errors.push(m.text().slice(0, 200))
    })
    pg.on('request', (req) => {
      if (!req.url().startsWith(base) && !req.url().startsWith('https://api.emailjs.com/'))
        errors.push(req.url())
    })
    let sendCount = 0
    await pg.route('https://api.emailjs.com/**', (route) => {
      const method = route.request().method()
      if (method === 'POST') sendCount++
      return route.fulfill({
        status: method === 'POST' && sendCount === 1 ? 503 : 200,
        body: 'OK',
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
        },
      })
    })
    async function go(path = '') {
      const res = await pg.goto(base + path)
      assert.equal(res.status(), 200)
      await pg.waitForSelector('.motion-toggle', { state: 'attached' })
      await pg.evaluate(() => document.fonts.ready)
    }
    async function axe(label) {
      if (name !== 'chromium') return
      const items = await pg.evaluate(async () => {
        const report = await window.axe.run({
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
          },
        })
        return report.violations.map((v) => [v.id, v.nodes.slice(0, 3).map((n) => n.target)])
      })
      if (items.length) violations.push([label, items])
    }
    if (name === 'chromium') await pg.addInitScript({ path: 'node_modules/axe-core/axe.min.js' })
    const widths = [320, 390, 768, 1024, 1440, 2560]
    for (const p of pages) {
      await go(p.path.slice(1))
      assert.equal(await pg.title(), p.title)
      assert.equal(await pg.locator('h1').count(), 1)
      for (const width of widths) {
        await pg.setViewportSize({ width, height: 860 })
        const info = await pg.evaluate(() => [
          document.documentElement.scrollWidth,
          document.fonts.check('16px Inter'),
          document.querySelector('h1').getBoundingClientRect().right,
        ])
        if (info[0] > width + 1 || !info[1] || info[2] > width + 1)
          errors.push([p.path, width, info])
      }
      await pg.setViewportSize({ width: 1280, height: 840 })
      await axe(p.path)
    }
    console.log(
      name,
      pages.length + ' routes × ' + widths.length + ' widths',
      JSON.stringify({ errors, violations }).slice(0, 1250),
    )
    await go()
    const coverLink = pg.locator('.study-caption a')
    const discipline = async (id) => {
      assert.equal(await coverLink.getAttribute('href'), config.base + 'projects/?discipline=' + id)
    }
    await discipline('editorial')
    await pg.getByRole('button', { name: 'Next discipline' }).click()
    await discipline('brand')
    await pg.getByRole('button', { name: 'Next discipline' }).click()
    await discipline('ui')
    await pg.getByRole('button', { name: 'Previous discipline' }).click()
    await discipline('brand')
    await coverLink.click()
    await pg.waitForSelector('.studio-archive')
    assert.equal(await pg.locator('.studio-project-card').count(), 4)
    await pg.getByRole('button', { name: 'List view' }).click()
    await pg.locator('.studio-project-list a').first().click()
    await pg.waitForSelector('.studio-case')
    await pg.locator('.case-nav a').first().click()
    await pg.waitForSelector('.studio-project-list')
    assert.equal(await pg.locator('.studio-project-card').count(), 4)
    assert.equal(await pg.locator('head script[type="application/ld+json"]').count(), 1)
    assert.equal(await pg.locator('head link[rel="canonical"]').count(), config.origin ? 1 : 0)
    await pg.locator('.theme-toggle').click()
    await go()
    await pg.waitForSelector('html[data-theme="dark"]')
    await axe('dark theme')
    await pg.locator('.theme-toggle').click()
    await pg.setViewportSize({ width: 390, height: 844 })
    await go()
    await pg.keyboard.press('Tab')
    assert.equal(await pg.evaluate(() => document.activeElement.className), 'skip')
    await pg.keyboard.press('Enter')
    await pg.waitForSelector('#main:focus')
    await pg.locator('.menu-toggle').click()
    await pg.waitForSelector('#mobile-menu[open]')
    await pg.keyboard.press('Shift+Tab')
    assert.equal(await pg.evaluate(() => document.activeElement.className), 'nav-contact')
    await pg.keyboard.press('Tab')
    assert.equal(await pg.evaluate(() => document.activeElement.className), 'icon-button')
    await axe('open drawer')
    await pg.keyboard.press('Escape')
    await pg.waitForSelector('.menu-toggle:focus')
    await pg.locator('.menu-toggle').click()
    await pg.locator('#mobile-menu .nav-link').first().click()
    await pg.waitForSelector('#main:focus')
    await pg.locator('.work-filter').nth(2).click()
    await pg.waitForFunction(() => document.querySelectorAll('.studio-project-card').length === 4)
    await pg.locator('#card-forward-magazine').click()
    await pg.waitForSelector('.studio-case')
    await pg.goBack()
    await pg.waitForSelector('#card-forward-magazine:focus')
    assert.equal(await pg.locator('.studio-project-card').count(), 4)
    await go('#/bio')
    await pg.waitForSelector('.bio-grid')
    await go('#/contact')
    await pg.waitForSelector('#contact-form')
    await go('#/?view=projects&project=glacier')
    await pg.waitForSelector('.studio-case')
    await go('?view=projects&project=glacier')
    assert.ok(pg.url().endsWith('/projects/glacier/'))
    await go('bio/')
    await pg.locator('.cv-block button').first().click()
    await pg.waitForFunction(
      () => document.querySelectorAll('.bio-sidebar details[open]').length === 5,
    )
    await pg.locator('.cv-block button').first().click()
    await pg.waitForFunction(
      () => document.querySelectorAll('.bio-sidebar details[open]').length === 0,
    )
    await pg.evaluate(() => window.dispatchEvent(new Event('beforeprint')))
    assert.equal(await pg.locator('details[open]').count(), 16)
    await pg.evaluate(() => window.dispatchEvent(new Event('afterprint')))
    await go('contact/?intent=studio')
    await pg.waitForFunction(() => document.getElementById('subject').value.length > 0)
    const submit = pg.locator('form button')
    await submit.click()
    await pg.waitForSelector('#name:focus')
    assert.equal(await pg.locator('[aria-invalid=true]').count(), 3)
    await pg.locator('#name').fill('Test')
    await pg.locator('#email').fill('qa@example.invalid')
    await pg.locator('#message').fill('Offline test')
    if (!config.email || config.emailjs) {
      await submit.click()
      await pg.waitForSelector('#draft')
      assert.match(await pg.locator('#draft').inputValue(), /Offline test/)
      if (config.emailjs) {
        await submit.click()
        await pg.waitForFunction(() => document.body.innerText.includes('accepted for delivery'))
        assert.equal(sendCount, 2)
      } else assert.equal(sendCount, 0)
    }
    await pg.locator('.motion-toggle').click()
    await go()
    await pg.waitForSelector('html.no-motion')
    await pg.locator('.motion-toggle').click()
    await pg.emulateMedia({ reducedMotion: 'reduce' })
    await pg.waitForFunction(() => !document.querySelector('.clients-section button'))
    await pg.locator('.folio-hero-actions .primary-action').click()
    await pg.waitForSelector('#work:focus')
    if (config.media['detail1.webp']) {
      await go('projects/isola-bio/')
      await pg.locator('.gallery-grid a').first().click()
      await pg.waitForSelector('#gallery-dialog[open]')
      await axe('lightbox')
      await pg.keyboard.press('ArrowRight')
      if (config.media['detail2.webp'])
        await pg.waitForFunction(() =>
          document.querySelector('.gallery-controls p').textContent.startsWith('2'),
        )
      await pg.keyboard.press('Escape')
      await pg.waitForSelector('.gallery-grid a:focus')
    }
    assert.equal((await pg.goto(base + 'not-a-page/')).status(), 404)
    await pg.waitForSelector('h1')
    assert.equal(await pg.locator('meta[name=robots]').getAttribute('content'), 'noindex,follow')
    const plain = await browser.newPage({ javaScriptEnabled: false })
    await plain.goto(base + 'projects/')
    assert.equal(await plain.locator('.studio-project-card').count(), 10)
    assert.deepEqual(errors, [])
    assert.deepEqual(violations, [])
    console.log(
      name,
      'PASS: navigation, keyboard, filter, legacy URL, bio, contact, reduced motion, 404, HTML without JS.',
    )
  } finally {
    await browser.close()
  }
}
try {
  for (const name of (process.env.BROWSERS || 'chromium').split(',')) await run(name)
} finally {
  app.close()
}
