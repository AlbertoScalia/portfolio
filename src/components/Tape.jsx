// @ts-check
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import { disciplines } from '../data/projects'
import { DisciplineSign, disciplineName, disciplinePath, studyOf } from './Manifesto'

/** @param {{ items?: typeof disciplines }} props */
export default function Tape({ items = disciplines }) {
  if (!items.length) return null
  return (
    <nav className="folio-disciplines" aria-label="Projects by discipline">
      {items.map((item) => {
        const name = disciplineName(item)
        return (
          <Link
            key={item.id}
            to={disciplinePath(item.id)}
            data-study={studyOf(item.id)}
            aria-label={name + ' projects'}
          >
            <DisciplineSign id={item.id} />
            <span>
              {name.replace(/ design$/i, '')}
              <ArrowUpRight size="0.9em" aria-hidden />
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
