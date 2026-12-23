// @ts-check
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play } from '@phosphor-icons/react'
import { clients } from '../data/clients'
import { intents } from '../utils/site'
import Media from './ui/Media'
import useMotionPref from '../hooks/useMotionPref'
import { useReady } from '../hooks/useReady'

function ClientLogos({ duplicate = false }) {
  return (
    <ul aria-hidden={duplicate || undefined}>
      {clients.map(({ id, name }) => (
        <li key={id}>
          <Media
            file={'Logo' + id + '.webp'}
            sizes="(max-width: 400px) 40vw, 176px"
            alt={name}
            fallback={<span>{name}</span>}
          />
        </li>
      ))}
    </ul>
  )
}

function ClientReel() {
  const reduce = useMotionPref()
  const ready = useReady()
  const [play, setPlay] = useState(false)
  const viewport = useRef(/** @type {HTMLDivElement | null} */ (null))
  const canPlay = ready && !reduce && clients.length > 1
  const moving = play && canPlay

  useEffect(() => {
    if (reduce) {
      setPlay(false)
      return
    }
    if (!moving) return
    const node = viewport.current
    if (!node) return
    let visible = !window.IntersectionObserver
    const sync = () => node.classList.toggle('reel-paused', document.hidden || !visible)
    document.addEventListener('visibilitychange', sync)
    sync()
    const observer =
      window.IntersectionObserver &&
      new IntersectionObserver(([entry]) => {
        if (!entry) return
        visible = entry.isIntersecting
        sync()
      })
    observer?.observe(node)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
      node.classList.remove('reel-paused')
    }
  }, [moving, reduce])

  return (
    <section
      className="clients-section site-container studio-section"
      aria-labelledby="clients-title"
    >
      <div className="split-heading">
        <h2 className="type-section" id="clients-title">
          Selected clients
        </h2>
        {canPlay && (
          <button
            type="button"
            className="reel-button"
            aria-controls="client-logos"
            aria-pressed={moving}
            onClick={() => setPlay((value) => !value)}
          >
            {moving ? (
              <Pause size={17} weight="fill" aria-hidden />
            ) : (
              <Play size={17} weight="fill" aria-hidden />
            )}
            {moving ? 'Show all clients' : 'Play client reel'}
          </button>
        )}
      </div>
      <div className="client-window" id="client-logos" ref={viewport}>
        <div className={moving ? 'marquee-track' : 'static-logos'}>
          <ClientLogos />
          {moving && <ClientLogos duplicate />}
        </div>
      </div>
    </section>
  )
}

export default function ClientsMarquee() {
  const enquiries = intents.length
    ? intents.map(([key, label]) => ({ label, to: '/contact/?intent=' + encodeURIComponent(key) }))
    : [{ label: 'Get in touch', to: '/contact/' }]
  return (
    <>
      {clients.length > 0 && <ClientReel />}
      <section id="enquiries" className="cta-section on-accent" aria-labelledby="cta-title">
        <div className="site-container studio-section">
          <h2 className="type-display" id="cta-title">
            Let’s work together.
          </h2>
          <nav className="intent-links" aria-label="Contact by enquiry type">
            {enquiries.map(({ label, to }) => (
              <Link className="intent-link" key={to} to={to}>
                {label} <ArrowUpRight size="1em" aria-hidden />
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  )
}
