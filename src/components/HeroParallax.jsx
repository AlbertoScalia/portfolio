// @ts-check
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { disciplines } from '../data/projects'
import { Period } from './Reveal'
import Magnetic from './Magnetic'
import Tape from './Tape'

/** @param {{ items?: readonly (typeof disciplines)[number][] }} props */
export default function HeroParallax({ items = disciplines }) {
  return (
    <section className="site-container folio-hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="folio-title">
        <span>Books, </span>
        <span>brands &amp; </span>
        <span>
          interfaces
          <Period />
        </span>
      </h1>
      <p className="folio-hero-intro">
        I’m Alberto Scalia, an independent visual designer with roots in publishing.
      </p>
      <div className="folio-hero-actions">
        <Magnetic strength={0.06}>
          <a className="folio-button primary-action" href="#work">
            View work <ArrowDown size={19} aria-hidden />
          </a>
        </Magnetic>
        <Link className="folio-link" to="/bio/">
          About me <ArrowUpRight size={17} aria-hidden />
        </Link>
      </div>
      <Tape items={items} />
    </section>
  )
}
