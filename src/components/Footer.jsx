// @ts-check
import { useEffect, useState } from 'react'
import { ArrowUp } from '@phosphor-icons/react'
import { NavLink } from 'react-router-dom'
import config, { NAME, VAT } from '../utils/site'
import {
  navLinks as LINKS,
  socials as SOCIALS,
  contactEmail as EMAIL,
  Wordmark,
  ExternalLink,
} from './Navbar'
import useMotionPref, { useMotionOff, setMotionOff } from '../hooks/useMotionPref'
import { Action } from './ui/Actions'
import { useReady } from '../hooks/useReady'

const storageKey = 'portfolio-theme'
/** @typedef {{ dark: boolean; state: 'saved' | 'optimistic' | 'session' }} Preference */

function readTheme() {
  const initial = document.documentElement.dataset.theme
  try {
    return (localStorage.getItem(storageKey) || initial) === 'dark'
  } catch {
    return initial === 'dark'
  }
}
function ThemeToggle() {
  const [{ dark, state }, setPreference] = useState(
    /** @type {Preference} */ ({ dark: false, state: 'saved' }),
  )
  useEffect(() => {
    const update = () => {
      const active = readTheme()
      document.documentElement.dataset.theme = active ? 'dark' : 'light'
      setPreference({ dark: active, state: 'saved' })
    }
    /** @param {StorageEvent} event */
    const sync = (event) => {
      if (event.key === storageKey) update()
    }
    update()
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  useEffect(() => {
    if (state !== 'optimistic') return
    try {
      localStorage.setItem(storageKey, dark ? 'dark' : 'light')
      setPreference({ dark, state: 'saved' })
    } catch {
      // Retain the requested appearance in this tab, without claiming persistence.
      setPreference({ dark, state: 'session' })
    }
  }, [dark, state])
  function toggle() {
    document.documentElement.dataset.theme = dark ? 'light' : 'dark'
    setPreference({ dark: !dark, state: 'optimistic' })
  }
  return (
    <div className="theme-control">
      <button type="button" className="motion-toggle" aria-pressed={dark} onClick={toggle}>
        Dark theme <span aria-hidden>{dark ? 'On' : 'Off'}</span>
      </button>
      <p role="status">{state === 'session' ? 'Theme changed for this visit only.' : ''}</p>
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
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to} end>
                {label}
              </NavLink>
            ))}
            {!LINKS.some(([to]) => to.replace(/\/+$/, '') === '/legal') && (
              <NavLink to="/legal/" end>
                Privacy &amp; credits
              </NavLink>
            )}
          </nav>
          {SOCIALS.length > 0 && (
            <div>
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
