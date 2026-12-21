// @ts-check
import { Link } from 'react-router-dom'
import Reveal, { Period } from './Reveal'
import Media from './ui/Media'
import Guides from './Guides'

/** @param {{ children?: import('react').ReactNode }} props */
export default function StudioAbout({ children }) {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-title"
      className="site-container studio-section folio-about"
    >
      <div className="studio-about-grid">
        <Reveal className="portrait-mount">
          <Guides marks />
          <div className="studio-portrait-frame">
            <Media
              file="profile.webp"
              alt="Portrait of Alberto Scalia"
              sizes="(max-width: 480px) 88vw, (max-width: 767px) 416px, (min-width: 1600px) 490px, 31vw"
              fallback={
                <>
                  <Guides />
                  <span className="studio-portrait-fallback" aria-hidden="true">
                    AS<span>.</span>
                  </span>
                </>
              }
            />
          </div>
        </Reveal>
        <div className="studio-about-copy">
          <h2 className="type-display" id="about-intro-title">
            I start with the reader
            <Period />
          </h2>
          <p className="reading-copy">
            Working with publishers taught me how a line break can change the meaning of a sentence.
            I bring that same care to the words on a box and the labels on a screen.
          </p>
          {children}
          <Link className="folio-link" to="/bio/">
            Experience &amp; CV
          </Link>
        </div>
      </div>
    </section>
  )
}
