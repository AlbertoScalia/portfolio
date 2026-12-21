// @ts-check
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { disciplines } from '../data/projects'
import { Period } from './Reveal'
import Tape from './Tape'
import LocalTime from './LocalTime'

// The same sheets form a spread, the four axes of the wordmark and a stack of screens.
const sheets = Array.from({ length: 19 }, (_, index) => ({
  '--sheet': index / 18,
  '--axis': ((index % 4) - 1) * 45 + 'deg',
}))

function PaperStudy() {
  return (
    <div className="paper-plate" aria-hidden="true">
      <svg className="paper-study" viewBox="0 0 400 400" focusable="false">
        {sheets.map((sheet) => (
          <rect
            key={sheet['--sheet']}
            x="50"
            y="100"
            width="300"
            height="200"
            style={/** @type {import('react').CSSProperties} */ (sheet)}
          />
        ))}
      </svg>
    </div>
  )
}

/** @param {{ items?: typeof disciplines }} props */
export default function HeroParallax({ items = disciplines }) {
  return (
    <section className="site-container folio-hero" aria-labelledby="hero-title">
      <div className="folio-hero-composition">
        <div className="folio-context type-meta">
          <span className="availability">Open to work</span>
          <LocalTime />
        </div>
        <h1 id="hero-title" className="folio-title">
          <span>Books, </span>
          <span>brands &amp; </span>
          <span>
            interfaces
            <Period />
          </span>
        </h1>
        <p className="folio-hero-intro">
          I’m Alberto Scalia, a visual designer with roots in publishing.
        </p>
        <PaperStudy />
        <div className="folio-hero-actions">
          <a className="folio-button" href="#work">
            View work <ArrowDown size={18} aria-hidden />
          </a>
          <Link className="folio-link" to="/bio/">
            About me <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
        <Tape items={items} />
      </div>
    </section>
  )
}
