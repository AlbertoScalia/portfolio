import { readFile, writeFile, mkdir, rm, copyFile, access } from 'node:fs/promises'
import { existsSync } from 'node:fs'
const dev = process.argv.includes('--dev')
import sharp from 'sharp'
import { settings } from './settings.mjs'
const config = settings()
if (!config.cv && existsSync('public/Alberto-Scalia-CV.pdf')) config.cv = 'Alberto-Scalia-CV.pdf'
const dir = 'public/generated/'
await rm(dir, { recursive: true, force: true })
await mkdir(dir, { recursive: true })
const font = 'node_modules/@fontsource-variable/inter/'
await copyFile(font + 'files/inter-latin-wght-normal.woff2', dir + 'inter-latin.woff2')
await copyFile(font + 'LICENSE', dir + 'inter-license.txt')
await copyFile('node_modules/@phosphor-icons/react/LICENSE', dir + 'phosphor-license.txt')
const licenseNames = [
  'react',
  'react-dom',
  'react-router',
  'react-router-dom',
  'framer-motion',
  'motion-dom',
  'motion-utils',
  'scheduler',
  '@emailjs/browser',
  'tailwindcss',
  '@phosphor-icons/react',
  '@fontsource-variable/inter',
]
let licenses = ''
for (const pkg of licenseNames) {
  const p = 'node_modules/' + pkg + '/'
  const file = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'LICENSE-MIT'].find((f) => existsSync(p + f))
  if (!file) throw Error('Check license for ' + pkg)
  licenses += pkg + '\n' + (await readFile(p + file, 'utf8')) + '\n\n'
}
await writeFile(dir + 'licenses.txt', licenses)
if (config.cv) await access('public/' + config.cv)
const alt = JSON.parse(await readFile('src/data/alt.json', 'utf8'))
const sequence = (prefix, n) => Array.from({ length: n }, (_, i) => prefix + (i + 1) + '.webp')
const expected = [
  ...sequence('cover-project', 10),
  ...sequence('detail', 29),
  ...sequence('Logo', 13).filter((name) => name !== 'Logo11.webp'),
  'profile.webp',
]
const media = {}
for (const name of expected) {
  const path = 'public/assets/images/' + name
  if (!existsSync(path)) continue
  const image = sharp(path, { limitInputPixels: 80000000 })
  const { width, height, format, orientation } = await image.metadata()
  if (format !== 'webp' || !width || !height || orientation > 1)
    throw Error('Supply an oriented WebP for ' + name)
  if (dev) {
    media[name] = { src: config.base + 'assets/images/' + name, width, height, alt: alt[name] || '' }
    continue
  }
  const old = 'docs/assets/images/' + name
  const reuse = existsSync(old) && (await readFile(old)).equals(await readFile(path))
  const widths = [400, 800, 1280, 1920].filter((w) => w < width)
  widths.push(Math.min(width, 2048))
  const webp = [],
    avif = []
  for (const w of widths) {
    const filename = name.slice(0, -5) + '-' + w
    const url = config.base + 'generated/' + filename
    if (reuse && ['webp', 'avif'].every((ext) => existsSync('docs/generated/' + filename + '.' + ext))) {
      for (const ext of ['webp', 'avif'])
        await copyFile('docs/generated/' + filename + '.' + ext, dir + filename + '.' + ext)
    } else {
      await image
        .clone()
        .resize({ width: w })
        .webp({ quality: 86 })
        .toFile(dir + filename + '.webp')
      await image
        .clone()
        .resize({ width: w })
        .avif({ quality: 62, effort: 2 })
        .toFile(dir + filename + '.avif')
    }
    webp.push(url + '.webp ' + w + 'w')
    avif.push(url + '.avif ' + w + 'w')
  }
  media[name] = {
    src: config.base + 'assets/images/' + name,
    width,
    height,
    webp: webp.join(', '),
    avif: avif.join(', '),
    alt: typeof alt[name] === 'string' ? alt[name].trim() : '',
  }
}
await writeFile(
  dir + 'site.webmanifest',
  JSON.stringify(
    {
      name: 'Alberto Scalia — Visual Designer',
      short_name: 'Alberto Scalia',
      lang: 'en',
      start_url: config.base,
      scope: config.base,
      display: 'browser',
      background_color: '#F5F5F5',
      theme_color: '#F5F5F5',
      icons: [{ src: config.base + 'sign.svg', sizes: 'any', type: 'image/svg+xml' }],
    },
    null,
    2,
  ),
)
await writeFile(
  'src/generated.json',
  JSON.stringify({ ...config, year: new Date().getUTCFullYear(), media }, null, 2),
)
console.log('Assets ready:', Object.keys(media).length, 'of', expected.length)
