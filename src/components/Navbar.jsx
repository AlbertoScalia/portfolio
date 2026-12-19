import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, List } from '@phosphor-icons/react'
import { LINKS, NAME } from '../utils/site'
import RollText from './RollText'
import Cursor from './Cursor'
import Modal from './ui/Modal'
import useMotionPref from '../hooks/useMotionPref'
import { useReady } from '../hooks/useReady'

const menuLinks = LINKS.filter(([to]) => to !== '/')
const normalize = (path) => path.replace(/\/+$/, '') || '/'

function skipToContent(event) {
  const main = document.getElementById('main')
  if (!main) return
  event.preventDefault()
  main.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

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
    const inProjects = target === '/projects' && (page?.project || path.startsWith('/projects/'))
    return (
      <Link
        key={to}
        to={to}
        onClick={(event) => {
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) close()
        }}
        aria-current={inProjects ? 'location' : path === target ? 'page' : undefined}
        className={contact ? 'nav-contact' : 'nav-link'}
      >
        <RollText>{label}</RollText>
        {contact && <ArrowUpRight size={19} weight="bold" aria-hidden />}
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
          <Link
            to="/"
            className="nav-wordmark"
            aria-label={NAME + ', home'}
            aria-current={path === '/' ? 'page' : undefined}
          >
            alberto scalia
            <span className="wordmark-mark" aria-hidden>
              .
            </span>
          </Link>
          <div className="desktop-nav-links">{links}</div>
          {ready ? (
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-haspopup="dialog"
              aria-controls={open ? 'mobile-menu' : undefined}
            >
              Menu <List aria-hidden size={24} />
            </button>
          ) : (
            <Link to="/projects/" className="menu-toggle">
              Projects
            </Link>
          )}
        </nav>
        {!reduce && <div className="progress" aria-hidden />}
      </header>
      <Modal id="mobile-menu" title="Menu" open={open} onClose={close}>
        <nav aria-label="Mobile">{links}</nav>
      </Modal>
      {fine && !reduce && !open && <Cursor key={key} />}
    </>
  )
}
