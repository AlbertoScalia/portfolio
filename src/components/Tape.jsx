// @ts-check
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import { disciplines } from '../data/projects'
import { useReady } from '../hooks/useReady'
import { DisciplineSign, disciplineName, disciplinePath } from './Manifesto'
import { number } from './Reveal'
import Guides from './Guides'

/** @param {{ items?: readonly (typeof disciplines)[number][] }} props */
export default function Tape({ items = disciplines }) {
  const ready = useReady()
  const [index, setIndex] = useState(0)
  const active = index % Math.max(items.length, 1)
  const item = items[active]
  if (!item) return null
  const destination = disciplinePath(item.id)
  const label = disciplineName(item)
  /** @param {number} delta */
  function step(delta) {
    setIndex((value) => (value + delta + items.length) % items.length)
  }
  return (
    <figure className="studies" aria-label="Projects by discipline">
      <div className="study-plate">
        <Guides marks />
        <DisciplineSign key={item.id} id={item.id} />
      </div>
      <figcaption className="study-caption">
        <div aria-live="polite" aria-atomic="true" id="discipline-label">
          <span className="type-meta">
            {number(active + 1)} / {number(items.length)}
          </span>
          <Link className="folio-link" to={destination}>
            <span>
              {label}
              <span className="sr-only"> projects</span>
            </span>
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
        {ready && items.length > 1 && (
          <div className="study-controls">
            <button
              type="button"
              className="icon-button"
              aria-label="Previous discipline"
              aria-controls="discipline-label"
              onClick={() => step(-1)}
            >
              <ArrowLeft size={20} aria-hidden />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Next discipline"
              aria-controls="discipline-label"
              onClick={() => step(1)}
            >
              <ArrowRight size={20} aria-hidden />
            </button>
          </div>
        )}
      </figcaption>
    </figure>
  )
}
