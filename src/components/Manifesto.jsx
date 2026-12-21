// @ts-check
import { disciplines } from '../data/projects'
import { ArrowUpRight } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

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
      {studyOf(id) === 'interface' ? (
        <>
          <rect x="8" y="13" width="84" height="74" rx="4" />
          <path d="M8 29H92M23 13V29M22 44H45V72H22ZM54 45H78M54 55H78M54 65H69" />
        </>
      ) : studyOf(id) === 'brand' ? (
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

/** @param {string} id */
export function studyOf(id) {
  if (/^(ui|digital|interface|web)/i.test(id)) return 'interface'
  if (/^(brand|pack|identity)/i.test(id)) return 'brand'
  return 'editorial'
}

/** @param {(typeof disciplines)[number]} item */
export function disciplineName({ id, label }) {
  if (id === 'ui') return 'Interface design'
  if (/^(brand|branding|identity)$/i.test(id)) return 'Brand design'
  if (/^(editorial|publishing|print)$/i.test(id)) return 'Editorial design'
  return label
}

/** @param {string} id */
export const disciplinePath = (id) => '/projects/?discipline=' + encodeURIComponent(id)

const approach = {
  editorial: 'I use type, margins and the sequence of spreads to set the pace of a book.',
  brand: 'I build identities that hold together from a single label to a full range of packaging.',
  interface:
    'I use hierarchy, labels and navigation to show people where they are and what they can do next.',
}

/** @param {{ items?: typeof disciplines }} props */
export default function Manifesto({ items = disciplines }) {
  if (!items.length) return null
  return (
    <section id="expertise" aria-labelledby="approach-title" className="folio-expertise">
      <h3 id="approach-title" className="sr-only">
        How I work
      </h3>
      <dl>
        {items.map((item) => (
          <Reveal key={item.id} className="discipline-entry">
            <dt>
              <Link to={disciplinePath(item.id)} className="folio-link">
                <span>
                  {disciplineName(item)}
                  <span className="sr-only"> projects</span>
                </span>
                <ArrowUpRight size={17} aria-hidden />
              </Link>
            </dt>
            <dd>{item.copy || approach[studyOf(item.id)]}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
