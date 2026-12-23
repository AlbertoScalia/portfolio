import config, { NAME, ROLE, asset, internal, socials, webURL } from './site'
export { homeMeta, bioMeta, contactMeta, archiveMeta, projectMeta } from './routes'
import { categoryOf } from '../data/projects'

/** @typedef {{origin:string,shareImage?:string,shareAlt?:string}} HeadOptions */
/** @typedef {{path:string,title:string,description:string,label?:string,kind?:string,cover?:string,items?:readonly {name:string,path:string}[]}} PageMeta */

export const absolute = (path, origin = config.origin) =>
  origin ? origin + config.base + path.replace(/^\//, '') : ''
export const serialize = (value) =>
  JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')

function person(origin) {
  return {
    '@type': 'Person',
    name: NAME,
    jobTitle: ROLE,
    ...(origin ? { '@id': absolute('/#person', origin), url: absolute('/bio/', origin) } : {}),
    ...(socials.length ? { sameAs: socials.map((s) => s.href) } : {}),
  }
}
function authorFor(origin) {
  return origin ? { '@id': absolute('/#person', origin) } : person(origin)
}
export const profilePageLd = (origin = config.origin) => ({
  '@type': 'ProfilePage',
  mainEntity: authorFor(origin),
})
export const contactPageLd = (origin = config.origin) => ({
  '@type': 'ContactPage',
  about: authorFor(origin),
})

export function graph(page, origin = config.origin) {
  const url = (path) => absolute(path, origin)
  const author = authorFor(origin)
  const site = { '@type': 'WebSite', name: NAME + ' — ' + ROLE, author, inLanguage: 'en' }
  const project = page.project
  const listing = page.items
  const kind =
    page.path === '/bio/'
      ? profilePageLd(origin)
      : page.path === '/contact/'
        ? contactPageLd(origin)
        : { '@type': page.kind || (listing ? 'CollectionPage' : project ? 'ItemPage' : 'WebPage') }
  const web = { ...kind, name: page.title, description: page.description, inLanguage: 'en' }
  const nodes = [person(origin), site, web]
  if (origin) {
    Object.assign(site, { '@id': url('/#website'), url: url('/') })
    Object.assign(web, { url: url(page.path), isPartOf: { '@id': site['@id'] } })
    if (page.path !== '/') {
      const trail = [['Home', '/']]
      if (project) trail.push(['Projects', '/projects/'])
      trail.push([page.label || page.title, page.path])
      nodes.push({
        '@type': 'BreadcrumbList',
        itemListElement: trail.map(([name, path], i) => ({
          '@type': 'ListItem',
          name,
          position: i + 1,
          item: url(path),
        })),
      })
    }
  }
  if (project) {
    web.mainEntity = {
      '@type': 'CreativeWork',
      name: project.title,
      description: project.subtitle,
      creator: author,
      genre: categoryOf(project),
    }
    if (origin) {
      web.mainEntity.url = web.url
      const cover = asset(project.image)
      if (cover) web.mainEntity.image = new URL(cover.src, url('/')).href
    }
  } else if (listing) {
    web.mainEntity = {
      '@type': 'ItemList',
      itemListElement: listing
        .filter((item) => internal(item.path))
        .map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          ...(origin ? { url: url(item.path) } : {}),
        })),
    }
  }
  return { '@context': 'https://schema.org', '@graph': nodes }
}

function resolveOrigin(value) {
  if (!value) return ''
  const url = new URL(value)
  const development =
    url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  if ((url.protocol !== 'https:' && !development) || url.username || url.password)
    throw new Error('Invalid portfolio origin.')
  return url.origin
}

export function headData(page, options = {}) {
  if (!internal(page.path)) throw new Error('Invalid portfolio path.')
  const origin = resolveOrigin(options.origin ?? config.origin)
  const canonical = page.missing ? '' : absolute(page.path, origin)
  const items = [
    ['name', 'description', page.description],
    ['name', 'author', NAME],
    ['name', 'robots', config.indexable && !page.missing ? 'index,follow' : 'noindex,follow'],
    ['property', 'og:title', page.title],
    ['property', 'og:type', page.project ? 'article' : 'website'],
    ['property', 'og:description', page.description],
    ['property', 'og:site_name', NAME],
    ['property', 'og:locale', 'en_GB'],
    ['name', 'twitter:card', canonical ? 'summary_large_image' : 'summary'],
    ['name', 'twitter:title', page.title],
    ['name', 'twitter:description', page.description],
  ]
  if (canonical) {
    const file = page.cover || page.project?.image
    const cover = file ? asset(file) : undefined
    const src = cover?.src || webURL(options.shareImage, true) || 'og-image.png'
    const image = new URL(src, absolute('/', origin)).href
    const alt = cover ? cover.alt || page.title : options.shareAlt || NAME + ' — ' + ROLE
    items.push(
      ['property', 'og:url', canonical],
      ['property', 'og:image', image],
      ['property', 'og:image:alt', alt],
      ['name', 'twitter:image', image],
      ['name', 'twitter:image:alt', alt],
    )
    if (cover?.width && cover.height)
      items.push(
        ['property', 'og:image:width', String(cover.width)],
        ['property', 'og:image:height', String(cover.height)],
      )
  }
  return {
    title: page.title,
    items,
    canonical,
    ld: page.missing ? '' : serialize(graph(page, origin)),
  }
}

const escape = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

export const renderHead = (page, options) => serializeHead(headData(page, options))

export function serializeHead(head) {
  const tags = ['<title>' + escape(head.title) + '</title>']
  for (const [key, value, content] of head.items) {
    tags.push(`<meta data-portfolio ${key}="${escape(value)}" content="${escape(content)}">`)
  }
  if (head.canonical)
    tags.push(`<link data-portfolio rel="canonical" href="${escape(head.canonical)}">`)
  if (head.ld) tags.push(`<script data-portfolio type="application/ld+json">${head.ld}</script>`)
  return tags.join('\n')
}
