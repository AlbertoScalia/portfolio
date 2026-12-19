import { projects, projectURL, findProject, disciplines } from '../data/projects'
export const pages = [
  [
    '/',
    'Home',
    'Alberto Scalia — Visual Designer',
    'Editorial design, identity, packaging and digital interfaces by Alberto Scalia. Explore selected work and discuss a project, studio collaboration or design role.',
  ],
  [
    '/projects/',
    'Projects',
    'Projects — Alberto Scalia',
    'Explore ten design projects, from bilingual books and festival identities to responsive shops, technical packaging and travel interfaces.',
  ],
  [
    '/bio/',
    'About',
    'About & CV — Alberto Scalia',
    'Explore Alberto Scalia’s editorial, visual and interface design experience, skills, training and printable CV.',
  ],
  [
    '/contact/',
    'Contact',
    'Contact — Alberto Scalia',
    'Prepare a project brief, discuss a studio collaboration or share a job opportunity with visual designer Alberto Scalia.',
  ],
  [
    '/legal/',
    'Privacy & credits',
    'Privacy & credits — Alberto Scalia',
    'How this portfolio handles messages and motion preferences, plus design credits, font licences and image rights.',
  ],
]
  .map(([path, label, title, description]) => ({ path, label, title, description }))
  .concat(
    projects.map((p) => ({
      path: projectURL(p),
      label: p.title,
      title: p.title + ' — Alberto Scalia',
      description: p.subtitle,
      project: p,
    })),
  )
export const missing = {
  path: '/404/',
  label: 'Page not found',
  title: 'Page not found — Alberto Scalia',
  description: 'Return to Alberto Scalia’s project index.',
  missing: true,
}
export function lookup(path) {
  return pages.find((p) => p.path === path.replace(/\/?$/, '/')) || missing
}
export function legacy(search) {
  const query = new URLSearchParams(search)
  if (query.get('view') !== 'projects') return ''
  if (!query.has('project')) return '/projects/'
  const project = findProject(query.get('project'))
  return project ? projectURL(project) : '/404/'
}
export const filterOf = (search) =>
  disciplines.find((d) => d.id === new URLSearchParams(search).get('discipline'))?.id || ''
