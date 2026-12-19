import { disciplines } from '../data/projects'

export default function Tape() {
  if (!disciplines.length) return null
  return (
    <div className="tape-section type-meta" aria-hidden="true">
      {[0, 1, 2].map((copy) => (
        <div key={copy} className="tape-track">
          {disciplines.map(({ id, label }) => (
            <span key={id}>{label}</span>
          ))}
        </div>
      ))}
    </div>
  )
}
