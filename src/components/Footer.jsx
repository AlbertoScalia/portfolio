// @ts-check
import { useEffect, useState } from 'react'
import { ArrowUp } from '@phosphor-icons/react/ArrowUp'
import { NavLink } from 'react-router-dom'
import config, {
  NAME,
  VAT,
  navLinks as LINKS,
  socials as SOCIALS,
  contactEmail as EMAIL,
} from '../utils/site'
import { Wordmark, ExternalLink } from './Navbar'
import useMotionPref, { useMotionOff, setMotionOff } from '../hooks/useMotionPref'
import { Action } from './ui/Actions'
import { useReady } from '../hooks/useReady'

const storageKey = 'portfolio-theme'
const hasLegalLink = LINKS.some(([to]) => to.replace(/\/+$/, '') === '/legal')

function ThemeToggle() {
  const [dark, setDark] = useState(false)
  const [temporary, setTemporary] = useState(false)

  /** @param {boolean} value */
  function apply(value) {
    document.documentElement.dataset.theme = value ? 'dark' : 'light'
    setDark(value)
  }
  useEffect(() => {
    const initial = document.documentElement.dataset.theme
    try {
      const saved = localStorage.getItem(storageKey)
      apply(saved === 'dark' || (saved !== 'light' && initial === 'dark'))
    } catch {
      apply(initial === 'dark')
    }
    /** @param {StorageEvent} event */
    function sync(event) {
      if (event.key !== storageKey && event.key !== null) return
      if (event.newValue && event.newValue !== 'light' && event.newValue !== 'dark') return
      apply(event.newValue === 'dark')
      setTemporary(false)
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function toggle() {
    const next = !dark
    apply(next)
    try {
      localStorage.setItem(storageKey, next ? 'dark' : 'light')
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
  }
  return (
    <div className="theme-control">
      <button type="button" className="theme-toggle" aria-pressed={dark} onClick={toggle}>
        Dark theme <span aria-hidden>{dark ? 'On' : 'Off'}</span>
      </button>
      <p role="status">{temporary ? 'Theme changed for this visit only.' : ''}</p>
    </div>
  )
}

export default function Footer() {
  const reduce = useMotionPref()
  const off = useMotionOff()
  const ready = useReady()

  function backToTop() {
    document.getElementById('main')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="site-footer on-dark">
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-identity">
            <Wordmark />
            <p>Visual Designer</p>
            {EMAIL && (
              <a href={'mailto:' + EMAIL} className="text-link">
                {EMAIL}
              </a>
            )}
          </div>
          <nav aria-labelledby="footer-index">
            <h2 className="type-meta" id="footer-index">
              Index
            </h2>
            <ul>
              {LINKS.map(([to, label]) => (
                <li key={to}>
                  <NavLink to={to} end>
                    {label}
                  </NavLink>
                </li>
              ))}
              {!hasLegalLink && (
                <li>
                  <NavLink to="/legal/" end>
                    Privacy &amp; credits
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>
          {SOCIALS.length > 0 && (
            <div className="footer-social">
              <h2 className="type-meta" id="footer-social">
                Elsewhere
              </h2>
              <ul aria-labelledby="footer-social">
                {SOCIALS.map(({ name, href }) => (
                  <li key={href}>
                    <ExternalLink href={href}>{name}</ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="footer-baseline">
          <p>
            © {config.year} {NAME}
            {VAT && ' · P.IVA ' + VAT}
          </p>
          {ready && (
            <>
              <div className="footer-preferences">
                <ThemeToggle />
                <button
                  className="motion-toggle"
                  type="button"
                  aria-pressed={off}
                  aria-describedby={reduce && !off ? 'system-motion' : undefined}
                  onClick={() => setMotionOff(!off)}
                >
                  Reduce motion <span aria-hidden>{off ? 'On' : reduce ? 'System' : 'Off'}</span>
                </button>
                {reduce && !off && (
                  <span className="sr-only" id="system-motion">
                    Motion is already reduced by your device settings.
                  </span>
                )}
              </div>
              <Action type="button" icon={ArrowUp} onClick={backToTop}>
                Back to top
              </Action>
            </>
          )}
        </div>
      </div>
    </footer>
  )
}
