// @ts-check
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, List } from '@phosphor-icons/react'
import { NAME, navLinks, webURL } from '../utils/site'
import Dialog, { canDialog } from './ui/Modal'
import RollText from './RollText'
import Cursor from './Cursor'
import LocalTime from './LocalTime'
import useMotionPref from '../hooks/useMotionPref'
import { useReady } from '../hooks/useReady'

export { Dialog, canDialog }
export {
  webURL,
  internal,
  contactEmail,
  socials,
  navLinks,
  archiveLink,
  cvLink,
  asset,
} from '../utils/site'
export { homeMeta, bioMeta, contactMeta, archiveMeta, projectMeta, renderHead } from '../utils/seo'
export { default as usePageHead } from '../hooks/usePageTitle'
/** @typedef {import('../utils/seo').PageMeta} PageMeta */
/** @typedef {import('../utils/seo').HeadOptions} HeadOptions */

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
      {NAME.toLowerCase()}
      <span className="wordmark-mark" aria-hidden>
        .
      </span>
    </Link>
  )
}

const menuLinks = navLinks.filter(([to]) => to !== '/')
/** @param {string} path */
const normalize = (path) => path.replace(/\/+$/, '') || '/'

/** @param {import('react').MouseEvent<HTMLAnchorElement>} event */
function skipToContent(event) {
  const main = document.getElementById('main')
  if (!main || !plainClick(event)) return
  event.preventDefault()
  main.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

/** @param {{ page?: { path?: string; project?: unknown } | null }} props */
export default function Navbar({ page }) {
  const [open, setOpen] = useState(false)
  const ready = useReady()
  const reduce = useMotionPref()
  const { pathname, key } = useLocation()
  const path = normalize(page?.path || pathname)
  const close = () => setOpen(false)
  useEffect(() => setOpen(false), [key])
  useEffect(() => {
    if (!open || !window.matchMedia) return
    const desktop = window.matchMedia('(min-width: 48rem)')
    const update = () => {
      if (desktop.matches) setOpen(false)
    }
    update()
    desktop.addEventListener('change', update)
    return () => desktop.removeEventListener('change', update)
  }, [open])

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
        {contact && <ArrowUpRight size={17} aria-hidden />}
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
        <div className="menu-context type-meta">
          <LocalTime />
          <span className="availability">Open to work</span>
        </div>
      </Dialog>
      {!reduce && !open && <Cursor key={key} />}
    </>
  )
}
