import config, { NAME, ROLE } from './site'
import { categoryOf } from '../data/projects'
export const absolute = (path) =>
  config.origin ? config.origin + config.base + path.replace(/^\//, '') : ''
export const serialize = (value) =>
  JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
const person = {
  '@type': 'Person',
  name: NAME,
  jobTitle: ROLE,
  ...(config.origin ? { '@id': absolute('/#person'), url: absolute('/bio/') } : {}),
  ...(config.social.length ? { sameAs: config.social.map((s) => s.href) } : {}),
}
const author = config.origin ? { '@id': person['@id'] } : person
export const profilePageLd = () => ({ '@type': 'ProfilePage', mainEntity: author })
export const contactPageLd = () => ({ '@type': 'ContactPage', about: author })
export function graph(page) {
  const site = { '@type': 'WebSite', name: NAME + ' — ' + ROLE, author, inLanguage: 'en' }
  if (config.origin) Object.assign(site, { '@id': absolute('/#website'), url: absolute('/') })
  const kind =
    page.path === '/bio/'
      ? profilePageLd()
      : page.path === '/contact/'
        ? contactPageLd()
        : { '@type': page.path === '/projects/' ? 'CollectionPage' : 'WebPage' }
  const web = { ...kind, name: page.title, description: page.description, inLanguage: 'en' }
  const nodes = [person, site, web]
  if (config.origin) {
    Object.assign(web, { url: absolute(page.path), isPartOf: { '@id': site['@id'] } })
    const crumbs = [['Home', '/']]
    if (page.project) crumbs.push(['Projects', '/projects/'])
    if (page.path !== '/') crumbs.push([page.label, page.path])
    if (crumbs.length > 1)
      nodes.push({
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, path], i) => ({
          '@type': 'ListItem',
          name,
          position: i + 1,
          item: absolute(path),
        })),
      })
  }
  if (page.project) {
    const p = page.project
    web.mainEntity = {
      '@type': 'CreativeWork',
      name: p.title,
      description: p.subtitle,
      creator: author,
      genre: categoryOf(p),
    }
    if (config.origin) web.mainEntity.url = web.url
    if (config.origin && config.media[p.image])
      web.mainEntity.image = absolute('assets/images/' + p.image)
  }
  return { '@context': 'https://schema.org', '@graph': nodes }
}
export function headData(page) {
  const social = config.origin && !page.missing
  const items = [
    ['name', 'description', page.description],
    ['name', 'robots', config.indexable && !page.missing ? 'index,follow' : 'noindex,follow'],
    ['property', 'og:title', page.title],
    ['property', 'og:type', page.project ? 'article' : 'website'],
    ['property', 'og:description', page.description],
    ['property', 'og:site_name', NAME],
    ['name', 'twitter:card', social ? 'summary_large_image' : 'summary'],
    ['name', 'twitter:title', page.title],
    ['name', 'twitter:description', page.description],
  ]
  if (social) {
    const cover = page.project && config.media[page.project.image]
    const image = cover
      ? absolute('assets/images/' + page.project.image)
      : absolute('og-image.png')
    const alt =
      cover?.alt || (page.project?.title && cover?.src && page.project.title) || NAME + ' — ' + ROLE
    items.push(
      ['property', 'og:url', absolute(page.path)],
      ['property', 'og:image', image],
      ['property', 'og:image:alt', alt],
      ['name', 'twitter:image', image],
      ['name', 'twitter:image:alt', alt],
    )
  }
  return {
    title: page.title,
    items,
    canonical: social ? absolute(page.path) : '',
    ld: page.missing ? '' : serialize(graph(page)),
  }
}
