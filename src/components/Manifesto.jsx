// @ts-check
import { disciplines } from '../data/projects'
import { Action, Index } from './ui/Actions'
import Reveal, { SectionTitle } from './Reveal'

/** @param {{ id: string; className?: string }} props */
export function DisciplineSign({ id, className = 'folio-discipline-sign' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
    >
      {id === 'ui' ? (
        <>
          <rect x="8" y="13" width="84" height="74" rx="4" />
          <path d="M8 29H92M23 13V29M22 44H45V72H22ZM54 45H78M54 55H78M54 65H69" />
        </>
      ) : id?.startsWith('brand') || id?.startsWith('pack') ? (
        <path d="M50 7 88 29V71L50 93 12 71V29ZM12 29 50 51 88 29M50 51V93M31 18 69 40V55" />
      ) : (
        <>
          <path d="M8 13H40Q50 13 50 21Q50 13 60 13H92V84H60Q50 84 50 91Q50 84 40 84H8ZM50 21V91" />
          <path d="M18 28H40M18 39H40M18 50H34M60 59H82M60 70H82" />
          <rect x="60" y="25" width="22" height="24" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  )
}

/** @param {{ items?: typeof disciplines }} props */
export default function Manifesto({ items = disciplines }) {
  if (!items.length) return null
  return (
    <section
      id="expertise"
      className="site-container studio-section folio-expertise"
      aria-labelledby="approach-title"
    >
      <Index number="03" name="Expertise" detail="Disciplines" />
      <SectionTitle id="approach-title">How I work</SectionTitle>
      <div className="folio-disciplines-grid">
        {items.map(({ id, label, title, copy }, index) => (
          <Reveal as="article" className="folio-discipline-card" key={id} delay={index * 0.045}>
            <div className="discipline-heading">
              <DisciplineSign id={id} />
              <span className="type-meta" aria-hidden>
                /{String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="type-project">{label}</h3>
            {copy && <p className="reading-copy">{copy}</p>}
            <Action to={'/projects/?discipline=' + encodeURIComponent(id)}>
              {'View ' + (id === 'ui' ? 'digital' : (title || label).toLowerCase()) + ' work'}
            </Action>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
