// @ts-check
import { number } from './Reveal'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import { disciplines } from '../data/projects'
import { Action } from './ui/Actions'
import { DisciplineSign } from './Manifesto'
import Guides from './Guides'
import LocalTime from './LocalTime'

/** @param {{ active: string | null }} props */
function HeroMark({ active }) {
  return (
    <div className="hero-mark" aria-hidden="true">
      <Guides marks />
      <div className="hero-symbol">
        {active ? (
          <DisciplineSign id={active} key={active} className="hero-preview" />
        ) : (
          <svg focusable="false" className="folio-sign" viewBox="0 0 160 160">
            <path
              d="M80 5V155M5 80H155M27 27L133 133M133 27L27 133"
              fill="none"
              stroke="currentColor"
              strokeWidth="22"
            />
          </svg>
        )}
      </div>
    </div>
  )
}

/** @param {{ items?: typeof disciplines }} props */
export default function HeroParallax({ items = disciplines }) {
  const [hovered, setHovered] = useState(/** @type {string | null} */ (null))
  const [focused, setFocused] = useState(/** @type {string | null} */ (null))

  return (
    <section className="site-container folio-hero" aria-labelledby="hero-title">
      <div className="folio-hero-top type-meta">
        <span>Independent designer</span>
        <LocalTime className="folio-hero-edition" />
        <span className="availability">Open to work</span>
      </div>
      <div className="folio-hero-composition">
        <h1 id="hero-title" className="folio-title">
          <span>Visual </span>
          <span>
            Designer
            <span aria-hidden className="hero-period">
              .
            </span>
          </span>
        </h1>
        <HeroMark active={focused || hovered} />
        {items.length > 0 && (
          <nav className="folio-disciplines type-meta" aria-label="Projects by discipline">
            {items.map(({ id, label }, i) => (
              <Link
                key={id}
                to={'/projects/?discipline=' + encodeURIComponent(id)}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setHovered(id)
                }}
                onPointerLeave={() => setHovered(null)}
                onPointerCancel={() => setHovered(null)}
                onFocus={(event) => {
                  if (event.target.matches(':focus-visible')) setFocused(id)
                }}
                onBlur={() => setFocused(null)}
              >
                <span className="discipline-number" aria-hidden>
                  {number(i + 1)}
                </span>
                <span className="discipline-name">{label}</span>
                <ArrowUpRight size={16} aria-hidden />
              </Link>
            ))}
          </nav>
        )}
      </div>
      <div className="folio-hero-bottom">
        <p className="folio-payoff">
          From the printed page
          <br />
          to the screen.
        </p>
        <p className="folio-hero-intro">
          I’m Alberto Scalia. I design books, identities, packaging and interfaces that help people
          find their way through complex information.
        </p>
        <div className="folio-hero-actions">
          <a className="site-action primary-action" href="#work">
            Explore my work{' '}
            <span className="action-icon">
              <ArrowDown aria-hidden size={19} />
            </span>
          </a>
          <Action to="/bio/">About me</Action>
        </div>
      </div>
    </section>
  )
}
