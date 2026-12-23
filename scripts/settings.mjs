import { loadEnv } from 'vite'

const sequence = (prefix, n) => Array.from({ length: n }, (_, i) => prefix + (i + 1) + '.webp')
export const assetNames = [
  ...sequence('cover-project', 10),
  ...sequence('detail', 29),
  ...sequence('Logo', 13).filter((name) => name !== 'Logo11.webp'),
  'profile.webp',
]

export const defaultCV = 'Alberto-Scalia-CV.pdf'

export function settings(env = loadEnv('production', process.cwd(), '')) {
  const base = env.VITE_BASE_PATH?.trim() || '/portfolio/'
  if (!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base))
    throw Error('VITE_BASE_PATH must start and end with / and contain only safe segments.')
  const checkUrl = (s, origin = false) => {
    if (!s) return ''
    const u = new URL(s)
    if (
      u.protocol !== 'https:' ||
      u.username ||
      u.password ||
      (origin && u.href !== u.origin + '/')
    )
      throw Error('Use HTTPS and specify the base path separately.')
    return origin ? u.origin : u.href
  }
  const origin = checkUrl(env.VITE_SITE_URL?.trim() || 'https://albertoscalia.github.io', true)
  const indexable = (env.VITE_INDEXABLE || 'true') === 'true'
  if (indexable && !origin) throw Error('Indexing needs VITE_SITE_URL.')
  const email = (env.VITE_EMAIL ?? 'albscalia@gmail.com').trim()
  if (email && !/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email))
    throw Error('Invalid public email address.')
  const emailjs = ['SERVICE_ID', 'TEMPLATE_ID', 'PUBLIC_KEY'].map(
    (k) => env['VITE_EMAILJS_' + k]?.trim() || '',
  )
  if (emailjs.some(Boolean) && !emailjs.every((v) => /^[\w-]{1,128}$/.test(v)))
    throw Error('Provide all three EmailJS public parameters or leave them blank.')
  const cv = env.CV_FILE || ''
  if (cv && !/^[a-zA-Z0-9_-]+\.pdf$/.test(cv)) throw Error('CV_FILE must be a plain PDF filename.')
  const profiles = {
    LinkedIn: 'https://www.linkedin.com/in/alberto-scalia/',
    Behance: 'https://www.behance.net/albescalia',
    GitHub: 'https://github.com/AlbertoScalia',
  }
  const social = ['LinkedIn', 'Behance', 'GitHub']
    .map((name) => ({ name, href: checkUrl(env['VITE_' + name.toUpperCase()] ?? profiles[name]) }))
    .filter((s) => s.href)
  return { base, origin, indexable, email, cv, social, emailjs: emailjs[0] ? emailjs : null }
}
