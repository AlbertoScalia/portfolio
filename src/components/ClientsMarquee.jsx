// @ts-check
import { SectionTitle } from './Reveal'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from '@phosphor-icons/react'
import { clients } from '../data/clients'
import { intents } from '../utils/site'
import Media from './ui/Media'
import { Action, Index } from './ui/Actions'
import useMotionPref from '../hooks/useMotionPref'
import { useReady } from '../hooks/useReady'
import Tape from './Tape'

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
  const moving = play && !reduce
  const canPlay = ready && !reduce && clients.length > 1

  useEffect(() => {
    if (reduce) {
      setPlay(false)
      return
    }
    if (!moving || !window.IntersectionObserver) return
    const node = viewport.current
    if (!node) return
    let visible = false
    const sync = () => node.classList.toggle('reel-paused', document.hidden || !visible)
    document.addEventListener('visibilitychange', sync)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(node)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      node.classList.remove('reel-paused')
    }
  }, [moving, reduce])

  return (
    <section
      className="clients-section site-container studio-section"
      aria-labelledby="clients-title"
    >
      <Index number="05" name="Collaborations" detail="Clients" />
      <div className="split-heading">
        <SectionTitle id="clients-title">Selected clients</SectionTitle>
        {canPlay && (
          <button
            type="button"
            className="reel-button"
            aria-controls="client-logos"
            onClick={() => setPlay((value) => !value)}
          >
            {moving ? (
              <Pause size={17} weight="fill" aria-hidden />
            ) : (
              <Play size={17} weight="fill" aria-hidden />
            )}
            {moving ? 'Pause and show all' : 'Play client reel'}
          </button>
        )}
      </div>
      <div className="client-window" id="client-logos" ref={viewport}>
        <div
          className={moving ? 'marquee-track' : 'static-logos'}
          style={
            /** @type {import('react').CSSProperties & { '--reel-time': string }} */ ({
              '--reel-time': Math.max(22, clients.length * 4) + 's',
            })
          }
        >
          <ClientLogos />
          {moving && <ClientLogos duplicate />}
        </div>
      </div>
    </section>
  )
}

export default function ClientsMarquee() {
  return (
    <>
      {clients.length > 0 && <ClientReel />}
      <section id="enquiries" className="cta-section on-accent" aria-labelledby="cta-title">
        <Tape />
        <div className="site-container studio-section">
          <Index number="06" name="Contact" detail="Enquiries" />
          <h2 className="type-display" id="cta-title">
            Let’s work together.
          </h2>
          <div className="intent-links">
            {intents.map(([key, title]) => (
              <Action key={key} to={'/contact/?intent=' + encodeURIComponent(key)}>
                {title}
              </Action>
            ))}
            {!intents.length && <Action to="/contact/">Get in touch</Action>}
          </div>
        </div>
      </section>
    </>
  )
}
