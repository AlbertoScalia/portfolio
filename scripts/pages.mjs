import { access, rename, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { config } from '../.ssr/render.mjs'

const stage = '.pages-stage'
for (const name of [
  'index.html',
  '404.html',
  'projects/index.html',
  '.nojekyll',
  'sitemap.xml',
]) {
  await access(stage + '/' + name)
}
const html = await readFile(stage + '/index.html', 'utf8')
if (!html.includes('src="' + config.base + 'assets/'))
  throw Error('Incorrect public path.')
const previous = existsSync('docs')
const backup = '.pages-backup-' + Date.now()
if (previous) await rename('docs', backup)
try {
  await rename(stage, 'docs')
} catch (error) {
  if (previous) await rename(backup, 'docs')
  throw error
}
console.log('GitHub Pages ready in docs/', config.origin + config.base)
if (previous) console.log('Previous docs preserved locally in', backup)
