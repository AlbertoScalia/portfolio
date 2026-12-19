import { access, copyFile, mkdir } from 'node:fs/promises'
import { constants, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'

const folder = process.argv[2]
if (!folder) throw Error('Indica la cartella del vecchio progetto.')
const source = resolve(folder, 'public')
await access(source)
if (source === resolve('public'))
  throw Error('Scegli una cartella diversa da quella del nuovo progetto.')
const images = 'assets/images/'
await mkdir('public/' + images, { recursive: true })
const series = (name, count) =>
  Array.from({ length: count }, (_, i) => name + (i + 1) + '.webp')
const names = [
  'profile.webp',
  ...series('cover-project', 10),
  ...series('detail', 29),
  ...series('Logo', 13).filter((name) => name !== 'Logo11.webp'),
]
let total = 0
for (const name of [
  'Alberto-Scalia-CV.pdf',
  ...names.map((name) => images + name),
]) {
  const from = join(source, name)
  const to = join('public', name)
  if (!existsSync(from) || existsSync(to)) continue
  await copyFile(from, to, constants.COPYFILE_EXCL)
  total++
}
console.log('Nuovi file copiati:', total)
console.log(
  'Immagini riconosciute:',
  names.filter((n) => existsSync('public/' + images + n)).length,
  '/ 52',
)
console.log('CV disponibile:', existsSync('public/Alberto-Scalia-CV.pdf'))
