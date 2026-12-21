// @ts-check
import { Link } from 'react-router-dom'
import { disciplines } from '../data/projects'
import { Period } from './Reveal'
import Tape from './Tape'
import LocalTime from './LocalTime'

// Each sheet shares one centre. Its relative position determines the angle and scale.
// Changes of discipline affect only transforms, never the surrounding layout.
const sheets = Array.from({ length: 19 }, (_, i) => i / 18)

function PaperStudy() {
  return (
    <svg className="paper-study" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      {sheets.map((position) => (
        <rect
          key={position}
          x="50"
          y="100"
          width="300"
          height="200"
          style={/** @type {import('react').CSSProperties} */ ({ '--sheet': position })}
        />
      ))}
    </svg>
  )
}

/** @param {{ items?: typeof disciplines }} props */
export default function HeroParallax({ items = disciplines }) {
  return (
    <section className="site-container folio-hero" aria-labelledby="hero-title">
      <div className="folio-hero-composition">
        <h1 id="hero-title" className="folio-title">
          <span>Visual </span>
          <span>
            Designer
            <Period />
          </span>
        </h1>
        <PaperStudy />
        <div className="folio-hero-intro">
          <p>
            I’m Alberto Scalia. I bring a typographer’s eye to books, brand identities and digital
            products.
          </p>
          <div className="folio-hero-actions">
            <a className="folio-button" href="#work">
              View work
            </a>
            <Link className="folio-link" to="/bio/">
              About me
            </Link>
          </div>
        </div>
      </div>
      <div className="folio-hero-base">
        <Tape items={items} />
        <div className="folio-context type-meta">
          <LocalTime />
          <span className="availability">Open to work</span>
        </div>
      </div>
    </section>
  )
}
