import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { pages, config, absolute } from '../.ssr/render.mjs'
import { settings } from '../scripts/settings.mjs'
import { validate } from '../src/js/form-handler.js'
const read = (path) => readFileSync('docs/' + path, 'utf8')
test('Page count and unique path, title and description', () => {
  assert.equal(pages.length, 15)
  for (const key of ['path', 'title', 'description'])
    assert.equal(new Set(pages.map((p) => p[key])).size, pages.length)
})
for (const p of pages)
  test('Static document ' + p.path, () => {
    const text = read(p.path.slice(1) + 'index.html')
    for (const tag of ['h1', 'main', 'title'])
      assert.equal(text.match(new RegExp('<' + tag + '[ >]', 'g'))?.length, 1)
    const ids = Array.from(text.matchAll(/ id="([^"]+)"/g), (m) => m[1])
    assert.equal(ids.length, new Set(ids).size)
    assert.ok(ids.includes('main'))
    assert.equal(text.includes('rel="canonical"'), !!config.origin)
    if (config.origin) assert.ok(text.includes(absolute(p.path)))
    const json = JSON.parse(text.match(/<script [^>]+application\/ld\+json[^>]*>(.*?)<\/script>/)[1])
    assert.ok(json['@graph'].some((n) => n['@type'] === 'Person'))
    if (p.project) assert.ok(json['@graph'].some((n) => n.mainEntity?.['@type'] === 'CreativeWork'))
    for (const [tag] of text.matchAll(/<a [^>]+>/g)) {
      if (tag.includes('target="_blank"')) assert.match(tag, /rel="noopener noreferrer"/)
      const href = tag.match(/href="([^"]+)"/)?.[1]
      assert.ok(href)
      if (/^(https:|mailto:|#)/.test(href)) continue
      assert.ok(href.startsWith(config.base), href)
      const path = href.split(/[?#]/)[0].slice(config.base.length)
      assert.ok(existsSync('docs/' + path + (path.endsWith('/') || !path ? 'index.html' : '')), href)
    }
  })
test('Indexing and sitemap reflect configuration', () => {
  assert.equal(existsSync('docs/sitemap.xml'), !!config.origin)
  if (config.origin) assert.equal(read('sitemap.xml').match(/<loc>/g).length, pages.length)
  assert.equal(read('robots.txt').includes('Sitemap:'), config.indexable)
  assert.match(read('404.html'), /noindex,follow/)
  assert.ok(existsSync('docs/.nojekyll'))
})
test('Configuration rejects unsafe values and partial services', () => {
  for (const bad of [
    { VITE_SITE_URL: 'javascript:void(0)' },
    { VITE_BASE_PATH: '/../' },
    { VITE_EMAILJS_PUBLIC_KEY: 'one' },
    { VITE_EMAIL: 'bad' },
    { VITE_SITE_URL: 'http://example.invalid' },
    { CV_FILE: '../a.pdf' },
  ])
    assert.throws(() => settings(bad))
})
test('Validation, trimming and length', () => {
  const valid = { email: 'name@example.invalid', subject: 'hello', message: 'Hi', name: ' Pat ' }
  assert.deepEqual(validate(valid).errors, {})
  assert.equal(validate(valid).values.name, 'Pat')
  assert.equal(Object.keys(validate({}).errors).length, 4)
  for (const [key, value] of Object.entries({
    email: 'wrong',
    message: 'x'.repeat(5001),
    subject: 'header\ninjection',
    name: ' ',
  }))
    assert.ok(validate({ ...valid, [key]: value }).errors[key])
})
