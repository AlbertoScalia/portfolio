import { ArrowUp, ArrowUpRight } from '@phosphor-icons/react'
import { Link, NavLink } from 'react-router-dom'
import config, { NAME, LINKS, SOCIALS, VAT, EMAIL } from '../utils/site'
import useMotionPref, { useMotionOff, setMotionOff } from '../hooks/useMotionPref'
import { Action } from './ui/Actions'
import { useReady } from '../hooks/useReady'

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
            <Link to="/" className="nav-wordmark" aria-label={NAME + ', home'}>
              alberto scalia
              <span className="wordmark-mark" aria-hidden>
                .
              </span>
            </Link>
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
            {!LINKS.some(([to]) => to === '/legal/') && (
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
                    <a target="_blank" rel="noopener noreferrer" href={href}>
                      {name} <ArrowUpRight aria-hidden size={16} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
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
