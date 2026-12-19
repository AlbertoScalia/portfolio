import { readFile } from 'node:fs/promises'
const read = async (f) => JSON.parse(await readFile(f, 'utf8'))
const config = await read('src/generated.json')
const privacy = await read('src/data/privacy.json')
const required = []
if (!config.origin || !config.indexable)
  required.push('Set VITE_SITE_URL and enable VITE_INDEXABLE for this public release.')
if (!config.emailjs && !config.email) required.push('Set a direct email or configure EmailJS.')
if (!privacy.reviewed || !privacy.paragraphs.some((p) => typeof p === 'string' && p.trim()))
  required.push('Provide and review the privacy notice in src/data/privacy.json.')
for (const [name, asset] of Object.entries(config.media)) {
  if (/^(cover-project|detail)/.test(name) && !asset.alt)
    required.push('Provide contextual alt text for ' + name)
}
if (required.length) {
  console.error(required.join('\n'))
  process.exitCode = 1
} else console.log('Configuration checks passed. Complete manual QA before deployment.')
