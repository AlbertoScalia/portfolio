// @ts-check
import { ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight'
import { Link } from 'react-router-dom'
import Reveal, { SectionTitle } from './Reveal'
import Media from './ui/Media'
import Guides from './Guides'
import { NAME } from '../utils/site'

/** @param {{children?: import('react').ReactNode}} props */
export default function StudioAbout({ children }) {
  return (
    <section
      id="about-intro"
      className="site-container folio-about"
      aria-labelledby="about-intro-title"
    >
      <div className="split-heading">
        <SectionTitle id="about-intro-title">I start with the reader</SectionTitle>
      </div>
      <div className="studio-about-grid">
        <Reveal as="figure" className="about-portrait">
          <div className="studio-portrait-frame">
            <Media
              file="profile.webp"
              alt={'Portrait of ' + NAME}
              sizes="(min-width: 100rem) 536px, (min-width: 48rem) 34vw, (min-width: 32rem) 448px, 92vw"
              fallback={
                <>
                  <Guides />
                  <span className="portrait-initials" aria-hidden>
                    AS<span>.</span>
                  </span>
                </>
              }
            />
          </div>
          <figcaption className="portrait-caption">
            <span className="type-meta">{NAME}</span>
            <Link to="/bio/" className="folio-link">
              Experience &amp; CV <ArrowUpRight size={17} aria-hidden />
            </Link>
          </figcaption>
        </Reveal>
        <div className="studio-about-copy">
          <p className="reading-copy">
            A page turn, a label on a shelf, a button on a screen. I look at what people notice
            first and where their eyes go next.
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}
