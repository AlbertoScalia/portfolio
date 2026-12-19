import { mkdtemp, cp, rm, writeFile, mkdir, symlink } from 'node:fs/promises'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import sharp from 'sharp'
// A separate temporary site, reserved test origin and intercepted requests only.
const cwd = await mkdtemp(path.resolve('.qa-'))
try {
  await symlink(path.resolve('node_modules'), path.join(cwd, 'node_modules'), 'junction')
  for (const name of [
    'src',
    'public/sign.svg', 'public/og-image.png',
    'scripts',
    'tests',
    'package.json',
    'index.html',
    'tailwind.config.js',
    'postcss.config.js',
    'vite.config.js',
  ])
    await cp(name, path.join(cwd, name), { recursive: true })
  const media = path.join(cwd, 'public/assets/images')
  await mkdir(media, { recursive: true })
  const alt = {}
  for (const file of [
    'cover-project1.webp',
    'detail1.webp',
    'detail2.webp',
    'Logo1.webp',
    'profile.webp',
  ]) {
    await sharp({ create: { width: 520, height: 310, channels: 3, background: '#F54B32' } })
      .webp()
      .toFile(path.join(media, file))
    alt[file] = 'Geometric test fixture'
  }
  await writeFile(path.join(cwd, 'src/data/alt.json'), JSON.stringify(alt))
  const env = {
    ...process.env,
    VITE_SITE_URL: 'https://example.invalid',
    VITE_BASE_PATH: '/qa/',
    VITE_INDEXABLE: 'true',
    VITE_EMAILJS_SERVICE_ID: 'test_service',
    VITE_EMAILJS_TEMPLATE_ID: 'test_template',
    VITE_EMAILJS_PUBLIC_KEY: 'test_key',
    VITE_EMAIL: '',
    CV_FILE: '',
  }
  for (const args of [['run', 'build'], ['test'], ['run', 'test:browser']])
    execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', args, {
      cwd,
      env,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    })
} finally {
  await rm(cwd, { recursive: true, force: true })
}
