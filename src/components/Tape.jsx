// @ts-check
import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react/ArrowLeft'
import { ArrowRight } from '@phosphor-icons/react/ArrowRight'
import { ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight'
import { disciplines } from '../data/projects'
import { useReady } from '../hooks/useReady'
import { DisciplineSign, disciplineName, disciplinePath } from './Manifesto'
import { number, useSwipe } from './Reveal'
import Guides from './Guides'

/** @param {{ items?: readonly (typeof disciplines)[number][] }} props */
export default function Tape({ items = disciplines }) {
  const ready = useReady()
  const [index, setIndex] = useState(0)
  const labelId = useId()
  const swipe = useSwipe(step)
  const active = index % Math.max(items.length, 1)
  const item = items[active]
  if (!item) return null
  const destination = disciplinePath(item.id)
  const label = disciplineName(item)
  /** @param {number} delta */
  function step(delta) {
    if (items.length < 2) return
    setIndex((value) => (value + delta + items.length) % items.length)
  }
  /** @param {import('react').KeyboardEvent<HTMLElement>} event */
  function navigate(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || items.length < 2) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowRight' ? 1 : -1)
  }

  return (
    <figure className="studies" aria-label="Projects by discipline" onKeyDown={navigate} {...swipe}>
      <div className="study-plate">
        <Guides marks />
        <DisciplineSign key={item.id} id={item.id} />
      </div>
      <figcaption className="study-caption">
        <div className="study-label" aria-live="polite" aria-atomic="true" id={labelId}>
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
              aria-controls={labelId}
              onClick={() => step(-1)}
            >
              <ArrowLeft size={20} aria-hidden />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Next discipline"
              aria-controls={labelId}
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
