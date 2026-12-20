// @ts-check
import { disciplines } from '../data/projects'

/** @param {{ items?: typeof disciplines }} props */
export default function Tape({ items = disciplines }) {
  if (!items.length) return null
  return (
    <div className="tape-section type-meta" aria-hidden="true">
      {[0, 1, 2].map((copy) => (
        <div key={copy} className="tape-track">
          {items.map(({ id, label }) => (
            <span key={id}>{label}</span>
          ))}
        </div>
      ))}
    </div>
  )
}
