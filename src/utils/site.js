import config from '../generated.json'
export default config
export const NAME = 'Alberto Scalia'
export const ROLE = 'Visual Designer'
export const VAT = '06122990879'
export const EMAIL = config.email
export const CV_FILE = config.cv
export const CV_URL = CV_FILE ? config.base + CV_FILE : ''
export const ARCHIVE = 'https://www.behance.net/gallery/244847487/Personal-Portfolio-2021-2026'
export const SOCIALS = config.social.length
  ? config.social
  : [{ name: 'Portfolio on Behance', href: ARCHIVE }]
export const LINKS = [
  ['/', 'Home'],
  ['/projects/', 'Projects'],
  ['/bio/', 'About'],
  ['/contact/', 'Contact'],
]
export const intents = [
  ['project', 'Commission a project', 'What are you making, for whom and by when?'],
  [
    'studio',
    'Bring me into a studio',
    'Tell me about your team, the part you need help with and your schedule.',
  ],
  ['role', 'Discuss a role', 'Share the role, the working arrangement and your hiring timeline.'],
]

/** @typedef {{ readonly src: string; readonly alt?: string; readonly width?: number; readonly height?: number }} Asset */

// Navigation and validated destinations.

// Keep relative media paths. Reject protocol-relative addresses, credentials and controls.
const base = 'https://localhost/'
/** @param {string} s */
const invalid = (s) => /[\\\u0000-\u001f\u007f]/u.test(s) || s.startsWith('//')
/**
 * @param {string | null} [raw]
 * @returns {string | undefined}
 */
export function webURL(raw, local = false) {
  const value = typeof raw === 'string' ? raw.trim() : ''
  if (!value || invalid(value)) return
  try {
    const url = new URL(value, base)
    if (url.username || url.password || url.protocol !== 'https:') return
    if (/^https:\/\//i.test(value)) return url.href
    if (local && url.origin + '/' === base && !/^[a-z][a-z\d+.\-]*:/i.test(value)) return value
  } catch {
    return
  }
}
/**
 * @param {string} path
 * @returns {boolean}
 */
export function internal(path) {
  return (
    typeof path === 'string' &&
    path.startsWith('/') &&
    !invalid(path) &&
    !/%(?:0a|0d|5c)/i.test(path)
  )
}
export const contactEmail =
  EMAIL && /^[^\s@?&#%:,;<>]+@[^\s@?&#%:,;<>]+\.[^\s@?&#%:,;<>]+$/u.test(EMAIL) && !invalid(EMAIL)
    ? EMAIL
    : ''
export const socials = SOCIALS.flatMap(({ name, href }) => {
  const link = webURL(href)
  return link ? [{ name, href: link }] : []
})
export const navLinks = LINKS.filter(([to]) => internal(to))
export const archiveLink = webURL(ARCHIVE)
export const cvLink = webURL(CV_URL, true)
/**
 * @param {string} file
 * @returns {Asset | undefined}
 */
export function asset(file) {
  if (!Object.hasOwn(config.media, file)) return
  const media = config.media[file]
  return media && webURL(media.src, true) ? media : undefined
}
