// @ts-check
import { memo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight'
import { disciplines } from '../data/projects'

/** @typedef {(typeof disciplines)[number]} Discipline */

/** @param {string} id */
export function studyOf(id) {
  return id === 'ui' ? 'interface' : id === 'brand' ? 'brand' : 'editorial'
}

/** @param {Discipline} item */
export const disciplineName = (item) => item.title || item.label

/** @param {string} id */
export const disciplinePath = (id) => '/projects/?discipline=' + encodeURIComponent(id)

// Each leaf shares the same spine. Its fore edge follows the arc of a turned page.
/** @param {number} side @param {number} angle */
function leaf(side, angle) {
  const x = side * 217 * Math.cos(angle)
  const y = x * 0.3 - 217 * Math.sin(angle)
  const curl = 23 * Math.cos(angle)
  const a = Math.round(x * 0.3)
  const b = Math.round(y * 0.3 - curl)
  const c = Math.round(x * 0.73)
  const d = Math.round(y * 0.73 - curl)
  return `M0 0C${a} ${b} ${c} ${d} ${Math.round(x)} ${Math.round(y)}l136 -139C${c + 136} ${d - 139} ${a + 136} ${b - 139} 136 -139Z`
}
const pages = [-1, 1].flatMap((side) =>
  Array.from({ length: 12 }, (_, i) => leaf(side, ((side < 0 ? 1.53 : 0.62) * i) / 11)),
)

function Book() {
  return (
    <g transform="translate(232 361)">
      <path
        d="M-225 -63 0 4 222 70 358 -69V-59L222 80 0 14 -225 -53Z"
        fill="var(--site-ink)"
        stroke="none"
      />
      {pages.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  )
}

function Mark() {
  return (
    <g transform="translate(300 225)">
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 22.5})`}>
          <path d="M0 -214C-88 -199 -105 -87 -39 -22L-28 -35C-61 -83 -37 -158 0 -214Z" />
        </g>
      ))}
      <circle r="37" fill="var(--site-ink)" stroke="none" />
    </g>
  )
}

function Interface() {
  return (
    <g transform="matrix(1 -.28 .56 .78 -3 141)">
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          y={i * -14 + 98}
          width="402"
          height="271"
          rx="8"
          fill={i === 0 ? 'var(--site-ink)' : 'currentColor'}
        />
      ))}
      <g fill="var(--site-paper)" stroke="none">
        {[20, 34, 48].map((x) => (
          <circle key={x} cx={x} cy="18" r="4" />
        ))}
        <path d="M0 34H402V37H0Z M20 55H185V248H20Z M208 58H372V79H208Z M208 91H314V112H208Z M208 145H367V151H208Z M208 162H356V168H208Z M208 179H327V185H208Z" />
        <path
          d="M102 91V212M42 151H162M59 108L145 194M59 194L145 108"
          stroke="currentColor"
          strokeWidth="17"
        />
        <rect x="208" y="214" width="93" height="32" rx="16" fill="var(--site-ink)" />
      </g>
      <path d="M270 231L380 283 331 294 309 345Z" fill="var(--site-ink)" strokeWidth="5" />
    </g>
  )
}

const plates = { editorial: memo(Book), brand: memo(Mark), interface: memo(Interface) }

/** @param {{ id: string; className?: string }} props */
export function DisciplineSign({ id, className = 'folio-discipline-sign' }) {
  const Plate = plates[studyOf(id)]
  return (
    <svg
      viewBox="-12 -22 624 476"
      fill="currentColor"
      stroke="var(--site-paper)"
      strokeWidth="2.6"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
      focusable="false"
    >
      <Plate />
    </svg>
  )
}

/** @param {{ items?: readonly Discipline[] }} props */
export default function Manifesto({ items = disciplines }) {
  if (!items.length) return null
  return (
    <section id="expertise" aria-labelledby="approach-title" className="folio-expertise">
      <h3 id="approach-title" className="sr-only">
        How I work
      </h3>
      <dl className="discipline-list">
        {items.map((item) => (
          <div className="discipline-entry" key={item.id}>
            <dt>
              <Link to={disciplinePath(item.id)} className="folio-link">
                <span>
                  {disciplineName(item)}
                  <span className="sr-only"> projects</span>
                </span>
                <ArrowUpRight size={17} aria-hidden />
              </Link>
            </dt>
            <dd>{item.copy}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
