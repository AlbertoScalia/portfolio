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
