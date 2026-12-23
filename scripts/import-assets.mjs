import { access, copyFile, mkdir } from 'node:fs/promises'
import { constants, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { assetNames, defaultCV } from './settings.mjs'

const folder = process.argv[2]
if (!folder) throw Error('Indica la cartella del vecchio progetto.')
const source = resolve(folder, 'public')
await access(source)
if (source === resolve('public'))
  throw Error('Scegli una cartella diversa da quella del nuovo progetto.')
const images = 'assets/images/'
await mkdir('public/' + images, { recursive: true })
let total = 0
for (const name of [defaultCV, ...assetNames.map((name) => images + name)]) {
  const from = join(source, name)
  const to = join('public', name)
  if (!existsSync(from) || existsSync(to)) continue
  await copyFile(from, to, constants.COPYFILE_EXCL)
  total++
}
console.log('Nuovi file copiati:', total)
console.log(
  'Immagini riconosciute:',
  assetNames.filter((n) => existsSync('public/' + images + n)).length,
  '/',
  assetNames.length,
)
console.log('CV disponibile:', existsSync('public/' + defaultCV))
