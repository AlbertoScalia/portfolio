import { readFile, writeFile } from 'node:fs/promises'
import { settings } from './settings.mjs'
// Extract public IDs only. Never load or execute user-provided JSX.
const source = process.argv[2]
if (!source) throw Error('Pass the original Contact.jsx as the argument.')
const text = await readFile(source, 'utf8')
const fields = ['VITE_EMAILJS_SERVICE_ID', 'VITE_EMAILJS_TEMPLATE_ID', 'VITE_EMAILJS_PUBLIC_KEY']
const records = fields.map((key) => {
  const part = text.split('import.meta.env.' + key)[1]
  const id = part?.match(/^\s*\?\?\s*['"]([\w-]+)['"]/u)?.[1]
  if (!id) throw Error('Missing public identifier for ' + key)
  return [key, id]
})
settings(Object.fromEntries(records))
await writeFile(
  '.env.production.local',
  records.map(([key, value]) => key + '=' + value).join('\n') + '\n',
  { flag: 'wx', mode: 0o600 },
)
console.log(
  'Public EmailJS settings imported locally. Check the template and allowed origins before use.',
)
