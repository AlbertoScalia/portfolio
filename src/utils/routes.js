import { projects, projectURL, findProject, disciplines } from '../data/projects'
import { NAME, ROLE } from './site'

const sections = [
  [
    '/',
    'Home',
    NAME + ' — ' + ROLE,
    'Editorial design, brand identities, packaging and digital interfaces by ' +
      NAME +
      ', an independent visual designer based in Italy.',
  ],
  [
    '/projects/',
    'Projects',
    'Projects — ' + NAME,
    'Explore ' +
      projects.length +
      ' projects, from bilingual books and festival identities to packaging, online shops and travel apps.',
  ],
  [
    '/bio/',
    'About',
    'About & CV — ' + NAME,
    'Explore ' +
      NAME +
      '’s editorial, visual and interface design experience, skills, training and printable CV.',
  ],
  [
    '/contact/',
    'Contact',
    'Contact — ' + NAME,
    'Prepare a project brief, discuss a studio collaboration or share a job opportunity with visual designer ' +
      NAME +
      '.',
  ],
  [
    '/legal/',
    'Privacy & credits',
    'Privacy & credits — ' + NAME,
    'How this portfolio handles messages and motion preferences, plus design credits, font licences and image rights.',
  ],
]
const [home, archive, bio, contact, legal] = sections.map(([path, label, title, description]) => ({
  path,
  label,
  title,
  description,
}))
export const homeMeta = { ...home, kind: 'WebPage' }
export const bioMeta = { ...bio, kind: 'ProfilePage', cover: 'profile.webp' }
export const contactMeta = { ...contact, kind: 'ContactPage' }
export const archiveMeta = (items) => ({ ...archive, kind: 'CollectionPage', items })
export const projectMeta = (project, path = projectURL(project)) => ({
  path,
  project,
  kind: 'ItemPage',
  cover: project.image,
  label: project.title,
  title: project.title + ' — ' + NAME,
  description: project.subtitle || project.constraint || project.title + ' — ' + NAME,
})
const catalogue = projects.map((p) => ({ name: p.title, path: projectURL(p) }))
export const pages = [
  homeMeta,
  archiveMeta(catalogue),
  bioMeta,
  contactMeta,
  legal,
  ...projects.map((p) => projectMeta(p)),
]

export const missing = {
  path: '/404/',
  label: 'Page not found',
  title: 'Page not found — ' + NAME,
  description: 'Return to ' + NAME + '’s project index.',
  missing: true,
}
const index = new Map(pages.map((page) => [page.path, page]))
if (index.size !== pages.length) throw new Error('Duplicate portfolio route')

export function lookup(path) {
  return index.get(path.replace(/\/?$/, '/')) || missing
}
export function legacy(search) {
  const query = new URLSearchParams(search)
  if (query.get('view') !== 'projects') return ''
  if (!query.has('project')) return '/projects/'
  const project = findProject(query.get('project'))
  return project ? projectURL(project) : missing.path
}
export function filterOf(search) {
  const query = search instanceof URLSearchParams ? search : new URLSearchParams(search)
  const id = query.get('discipline')
  return disciplines.some((item) => item.id === id) ? id : ''
}
