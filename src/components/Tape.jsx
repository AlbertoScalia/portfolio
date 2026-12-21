// @ts-check
import { Link } from 'react-router-dom'
import { disciplines } from '../data/projects'
import { DisciplineSign, disciplineName, disciplinePath, studyOf } from './Manifesto'

/** @param {{ items?: typeof disciplines }} props */
export default function Tape({ items = disciplines }) {
  if (!items.length) return null
  return (
    <nav className="folio-disciplines" aria-label="Projects by discipline">
      {items.map((item) => (
        <Link key={item.id} to={disciplinePath(item.id)} data-study={studyOf(item.id)}>
          <DisciplineSign id={item.id} />
          <span>{disciplineName(item)}</span>
        </Link>
      ))}
    </nav>
  )
}
