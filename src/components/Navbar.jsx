// @ts-check
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { List, X } from '@phosphor-icons/react'
import config, { ARCHIVE, CV_URL, EMAIL, LINKS, NAME, SOCIALS } from '../utils/site'
import RollText from './RollText'
import Cursor from './Cursor'
import useMotionPref from '../hooks/useMotionPref'
import { useReady } from '../hooks/useReady'

/** @typedef {(typeof import('../data/projects').projects)[number]} Project */

/** @typedef {{ readonly src: string; readonly alt?: string; readonly width?: number; readonly height?: number }} Asset */

// Navigation and validated destinations.

// Keep relative media paths. Reject protocol-relative addresses, credentials and controls.
const base = 'https://local.invalid/'
/** @param {string} s */
const invalid = (s) => /[\\\u0000-\u001f\u007f]/u.test(s) || s.startsWith('//')
/**
 * @param {string | null} [raw]
 * @returns {string | undefined}
 */
export function webURL(raw, local = false) {
  const value = raw?.trim()
  if (!value || invalid(value)) return
  try {
    const url = new URL(value, base)
    if (url.username || url.password || url.protocol !== 'https:') return
    if (/^https:\/\//i.test(value)) return url.href
    if (local && url.origin === new URL(base).origin && !/^[a-z][a-z\d+.\-]*:/i.test(value))
      return value
  } catch {
    return
  }
}
/**
 * @param {string} path
 * @returns {boolean}
 */
export function internal(path) {
  return path.startsWith('/') && !invalid(path) && !/%(?:0a|0d|5c)/i.test(path)
}
/**
 * @param {import('react').MouseEvent} event
 * @returns {boolean}
 */
export function plainClick(event) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey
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

/** @param {{ href: string; children: import('react').ReactNode; className?: string }} props */
export function ExternalLink({ href, children, className }) {
  const safe = webURL(href, true)
  if (!safe) return null
  return (
    <a className={className} href={safe} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

/** @param {{ current?: boolean }} props */
export function Wordmark({ current = false }) {
  return (
    <Link
      to="/"
      className="nav-wordmark"
      aria-label={NAME + ', home'}
      aria-current={current ? 'page' : undefined}
    >
      <svg className="folio-sign" viewBox="0 0 160 160" aria-hidden="true" focusable="false">
        <path
          d="M80 5V155M5 80H155M27 27L133 133M133 27L27 133"
          fill="none"
          stroke="currentColor"
          strokeWidth="22"
        />
      </svg>
      {NAME.toLowerCase()}
      <span className="wordmark-mark" aria-hidden>
        .
      </span>
    </Link>
  )
}

export function canDialog() {
  return (
    typeof HTMLDialogElement !== 'undefined' &&
    typeof HTMLDialogElement.prototype.showModal === 'function'
  )
}
/** @typedef {{ id: string; title: string; open: boolean; onClose: () => void; onNavigate?: (direction: 1 | -1) => void; children: import('react').ReactNode }} DialogProps */

/** @param {DialogProps} props */
export function Dialog({ id, title, open, onClose, onNavigate, children }) {
  const element = useRef(/** @type {HTMLDialogElement | null} */ (null))
  const close = useRef(/** @type {HTMLButtonElement | null} */ (null))
  useEffect(() => {
    const dialog = element.current
    if (!open || !dialog || !canDialog()) return
    const origin = document.activeElement
    if (!dialog.open) dialog.showModal()
    close.current?.focus({ preventScroll: true })
    return () => {
      const restore = dialog.contains(document.activeElement)
      if (dialog.open) dialog.close()
      if (restore && origin instanceof HTMLElement && origin.isConnected)
        origin.focus({ preventScroll: true })
    }
  }, [open])
  /** @param {import('react').KeyboardEvent<HTMLDialogElement>} event */
  function onKeyDown(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Tab') {
      const targets = /** @type {NodeListOf<HTMLElement>} */ (
        event.currentTarget.querySelectorAll('a[href],button:enabled,[tabindex="0"]')
      )
      const first = targets[0],
        last = targets[targets.length - 1]
      if (event.shiftKey && first === document.activeElement) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && last === document.activeElement) {
        event.preventDefault()
        first?.focus()
      }
    }
    if (!onNavigate || event.shiftKey) return
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      onNavigate(event.key === 'ArrowRight' ? 1 : -1)
    }
  }
  return (
    <dialog
      id={id}
      ref={element}
      onKeyDown={onKeyDown}
      aria-labelledby={open ? id + '-title' : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {open && (
        <div className="dialog-inner">
          <div className="dialog-head">
            <h2 id={id + '-title'} className="type-project">
              {title}
            </h2>
            <button
              ref={close}
              className="icon-button"
              type="button"
              aria-label="Close dialog"
              onClick={onClose}
            >
              <X aria-hidden size={22} />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  )
}

const menuLinks = navLinks.filter(([to]) => to !== '/')
/** @param {string} path */
const normalize = (path) => path.replace(/\/+$/, '') || '/'

/** @param {import('react').MouseEvent<HTMLAnchorElement>} event */
function skipToContent(event) {
  const main = document.getElementById('main')
  if (!main) return
  event.preventDefault()
  main.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

/** @param {{ page?: { path?: string; project?: unknown } | null }} props */
export default function Navbar({ page }) {
  const [open, setOpen] = useState(false)
  const [fine, setFine] = useState(false)
  const ready = useReady()
  const reduce = useMotionPref()
  const { pathname, key } = useLocation()
  const path = normalize(page?.path || pathname)
  const close = useCallback(() => setOpen(false), [])

  useEffect(close, [close, key])
  useEffect(() => {
    if (!window.matchMedia) return
    const desktop = window.matchMedia('(min-width: 48rem)')
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => {
      if (desktop.matches) close()
      setFine(pointer.matches)
    }
    update()
    desktop.addEventListener('change', update)
    pointer.addEventListener('change', update)
    return () => {
      desktop.removeEventListener('change', update)
      pointer.removeEventListener('change', update)
    }
  }, [close])

  const links = menuLinks.map(([to, label]) => {
    const target = normalize(to)
    const contact = target === '/contact'
    const inProjects =
      target === '/projects' && (Boolean(page?.project) || path.startsWith('/projects/'))
    return (
      <Link
        key={to}
        to={to}
        onClick={(event) => {
          if (plainClick(event)) close()
        }}
        aria-current={inProjects ? 'location' : path === target ? 'page' : undefined}
        className={contact ? 'nav-contact' : 'nav-link'}
      >
        <RollText>{label}</RollText>
      </Link>
    )
  })

  return (
    <>
      <a className="skip" href="#main" onClick={skipToContent}>
        Skip to content
      </a>
      <header className="site-nav">
        <nav aria-label="Main" className="site-container nav-inner">
          <Wordmark current={path === '/'} />
          <div className="desktop-nav-links">{links}</div>
          {ready && canDialog() ? (
            <button
              type="button"
              className="menu-toggle"
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true })
                setOpen(true)
              }}
              aria-expanded={open}
              aria-haspopup="dialog"
              aria-controls={open ? 'mobile-menu' : undefined}
            >
              Menu <List aria-hidden size={24} />
            </button>
          ) : (
            <details className="native-menu" key={key}>
              <summary className="menu-toggle">
                Menu <List aria-hidden size={24} />
              </summary>
              <div>{links}</div>
            </details>
          )}
        </nav>
        {!reduce && <div className="progress" aria-hidden />}
      </header>
      <Dialog id="mobile-menu" title="Menu" open={open} onClose={close}>
        <nav aria-label="Mobile">{links}</nav>
      </Dialog>
      {fine && !reduce && !open && <Cursor key={key} />}
    </>
  )
}

// The same head descriptors drive static rendering and client navigation.

/** @typedef {'WebPage' | 'ProfilePage' | 'ContactPage' | 'CollectionPage' | 'ItemPage'} Kind */

/** @typedef {{ path: string; title: string; description: string; kind: Kind; cover?: string; items?: readonly { name: string; path: string }[] }} PageMeta */

/** @typedef {{ origin: string; shareImage?: string | undefined; shareAlt?: string | undefined }} HeadOptions */

/** @type {PageMeta} */
export const homeMeta = {
  path: '/',
  title: NAME + ' — Visual Designer in Italy',
  kind: 'WebPage',
  description:
    'Editorial design, brand identities, packaging and digital interfaces by ' +
    NAME +
    ', an independent visual designer based in Italy.',
}
/** @type {PageMeta} */
export const bioMeta = {
  path: '/bio/',
  title: 'About & CV — ' + NAME,
  kind: 'ProfilePage',
  cover: 'profile.webp',
  description:
    'Explore the experience, education, skills and tools of ' +
    NAME +
    ', a visual designer working with publishers, brands and digital teams.',
}
/** @type {PageMeta} */
export const contactMeta = {
  path: '/contact/',
  title: 'Contact — ' + NAME,
  kind: 'ContactPage',
  description:
    'Contact ' +
    NAME +
    ' to discuss a design project, a collaboration or a role. Share your brief, timing and contact details.',
}
/**
 * @param {NonNullable<PageMeta['items']>} items
 * @returns {PageMeta}
 */
export function archiveMeta(items) {
  return {
    path: '/projects/',
    title: 'Design projects — ' + NAME,
    kind: 'CollectionPage',
    items,
    description:
      'Browse the design portfolio of ' +
      NAME +
      ' by discipline, from editorial work and visual identities to packaging and interfaces.',
  }
}
/**
 * @param {Project} project
 * @param {string} path
 * @returns {PageMeta}
 */
export function projectMeta(project, path) {
  return {
    path,
    kind: 'ItemPage',
    title: project.title + ' — ' + NAME,
    cover: project.image,
    description:
      project.subtitle?.trim() ||
      project.constraint?.trim() ||
      project.title +
        ', a design project by ' +
        NAME +
        '. Explore the brief, the decisions and the outcome.',
  }
}

/** @typedef {{ name: 'title' | 'link' | 'meta' | 'script'; attrs: Record<string, string>; text?: string }} Tag */

/** @param {object} object */
const safeJSON = (object) =>
  JSON.stringify(object)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
/** @param {string} value */
const escape = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * @param {PageMeta} page
 * @param {HeadOptions} options
 * @returns {Tag[]}
 */
function tags(page, options) {
  const root = new URL(options.origin)
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(root.hostname)
  if (
    (root.protocol !== 'https:' && !(local && root.protocol === 'http:')) ||
    root.username ||
    root.password ||
    !internal(page.path)
  ) {
    throw new Error('Provide a trusted public origin and a root-relative route.')
  }
  const home = root.origin + '/'
  const url = new URL(page.path, home)
  url.search = ''
  url.hash = ''
  const canonical = url.href
  const cover = page.cover ? asset(page.cover) : undefined
  const src = webURL(cover?.src || options.shareImage, true)
  const image = src ? new URL(src, canonical).href : undefined
  const alt = cover ? cover.alt || page.title : options.shareAlt || NAME + ' — Visual Designer'
  const person = { '@id': home + '#person' }
  const site = { '@id': home + '#site' }
  const content = { '@id': canonical + '#work' }
  const list = { '@id': canonical + '#list' }
  const { title, description, kind } = page
  const common = { name: title, description, url: canonical, inLanguage: 'en-GB', image }
  /** @type {object[]} */
  const graph = [
    { '@type': 'WebSite', ...site, url: home, name: NAME, publisher: person, inLanguage: 'en-GB' },
    {
      '@type': 'Person',
      ...person,
      name: NAME,
      jobTitle: 'Visual Designer',
      url: home,
      sameAs: socials.map((s) => s.href),
    },
    {
      '@type': kind,
      '@id': canonical + '#page',
      ...common,
      isPartOf: site,
      about: person,
      mainEntity:
        kind === 'ItemPage'
          ? content
          : page.items
            ? list
            : kind === 'ProfilePage'
              ? person
              : undefined,
      breadcrumb: canonical !== home ? { '@id': canonical + '#breadcrumbs' } : undefined,
    },
  ]
  if (kind === 'ItemPage')
    graph.push({ '@type': 'CreativeWork', ...content, ...common, creator: person })
  if (page.items)
    graph.push({
      '@type': 'ItemList',
      ...list,
      itemListElement: page.items
        .filter((item) => internal(item.path))
        .map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          url: new URL(item.path, home).href,
        })),
    })
  if (canonical !== home) {
    const trail = [{ name: 'Home', item: home }]
    if (kind === 'ItemPage') trail.push({ name: 'Projects', item: home + 'projects/' })
    trail.push({ name: title, item: canonical })
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': canonical + '#breadcrumbs',
      itemListElement: trail.map((v, i) => ({ '@type': 'ListItem', position: i + 1, ...v })),
    })
  }
  /** @type {Record<string, string>} */
  const entries = {
    description,
    author: NAME,
    'og:type': 'website',
    'og:locale': 'en_GB',
    'og:site_name': NAME,
    'og:title': title,
    'og:description': description,
    'og:url': canonical,
    'twitter:card': image ? 'summary_large_image' : 'summary',
    'twitter:title': title,
    'twitter:description': description,
  }
  if (image) {
    entries['og:image'] = image
    entries['og:image:alt'] = alt
    entries['twitter:image'] = image
    entries['twitter:image:alt'] = alt
    if (cover?.width && cover.height) {
      entries['og:image:width'] = String(cover.width)
      entries['og:image:height'] = String(cover.height)
    }
  }
  /** @type {Tag[]} */
  const result = [
    { name: 'title', attrs: {}, text: title },
    { name: 'link', attrs: { rel: 'canonical', href: canonical } },
  ]
  for (const [key, value] of Object.entries(entries)) {
    result.push({
      name: 'meta',
      attrs: { [key.startsWith('og:') ? 'property' : 'name']: key, content: value },
    })
  }
  result.push({
    name: 'script',
    attrs: { type: 'application/ld+json' },
    text: safeJSON({ '@context': 'https://schema.org', '@graph': graph }),
  })
  return result
}

// Server or static build. Pass a configured origin, never an untrusted request header.
/**
 * @param {PageMeta} page
 * @param {HeadOptions} options
 * @returns {string}
 */
export function renderHead(page, options) {
  return tags(page, options)
    .map(({ name, attrs, text }) => {
      const attributes = Object.entries(attrs)
        .map(([key, value]) => ' ' + key + '="' + escape(value) + '"')
        .join('')
      const opening = '<' + name + ' data-portfolio-head=""' + attributes + '>'
      if (text === undefined) return opening
      return opening + (name === 'script' ? text : escape(text)) + '</' + name + '>'
    })
    .join('\n')
}

// Scope ownership to this route. Keep the host's robots, CSP and unrelated structured data.
/** @param {PageMeta} page */
export function usePageHead(page) {
  useEffect(() => {
    const { siteOrigin, shareImage, shareAlt } = document.documentElement.dataset
    // An HTTP development host must still render the route even without a public URL.
    const origin = siteOrigin || location.origin
    /** @type {Tag[] | undefined} */
    let list
    try {
      list = tags(page, { origin, shareImage, shareAlt })
    } catch {
      const previous = document.title
      document.title = page.title
      return () => {
        document.title = previous
      }
    }
    const selectors = [
      '[data-portfolio-head]',
      'title',
      'link[rel="canonical"]',
      'meta[name="description"]',
      'meta[name="author"]',
      ...[
        'type',
        'locale',
        'site_name',
        'title',
        'description',
        'url',
        'image',
        'image:alt',
        'image:width',
        'image:height',
      ].map((key) => 'meta[property="og:' + key + '"]'),
      ...['card', 'title', 'description', 'image', 'image:alt'].map(
        (key) => 'meta[name="twitter:' + key + '"]',
      ),
    ]
    const previous = Array.from(document.head.querySelectorAll(selectors.join(',')))
    const replacements = previous.map((node) => {
      const slot = document.createComment('portfolio')
      node.replaceWith(slot)
      return { node, slot }
    })
    const nodes = list.map(({ name, attrs, text }) => {
      const element = document.createElement(name)
      element.dataset.portfolioHead = ''
      for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value)
      if (text !== undefined) element.textContent = text
      return element
    })
    document.head.append(...nodes)
    return () => {
      nodes.forEach((el) => el.remove())
      replacements.forEach(({ node, slot }) => slot.replaceWith(node))
    }
  }, [page])
}
