// @ts-check
import { Action, Index } from './ui/Actions'
import Reveal from './Reveal'
import Media from './ui/Media'
import Guides from './Guides'

export default function StudioAbout() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-title"
      className="site-container studio-section folio-about"
    >
      <Index number="01" name="About" detail="Alberto Scalia" />
      <div className="studio-about-grid">
        <div>
          <Reveal as="h2" id="about-intro-title" className="type-display">
            I start with the <span className="studio-marked">reader.</span>
          </Reveal>
          <p className="reading-copy">
            Working with publishers taught me how a margin, a line break or a caption can change
            what someone sees first. I bring the same attention to a product box or a checkout
            screen.
          </p>
          <Action to="/bio/">Experience &amp; CV</Action>
        </div>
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
      </div>
    </section>
  )
}
