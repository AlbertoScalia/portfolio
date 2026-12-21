// @ts-check
import { Link } from 'react-router-dom'
import { experiences } from '../data/profile'
import Reveal from './Reveal'

const highlights = /** @type {const} */ ([
  ['50', 'Editorial and brand projects'],
  ['12', 'Publishers and academic institutions'],
])

export default function Stats() {
  return (
    <section
      id="experience"
      aria-labelledby="stats-title"
      className="on-dark studio-section stats-section"
    >
      <div className="site-container">
        <div className="split-heading">
          <h2 className="type-section" id="stats-title">
            Experience
          </h2>
          <Link to="/bio/" className="folio-link">
            Full CV
          </Link>
        </div>
        <div className="career-layout">
          <dl className="stats-grid">
            {highlights.map(([value, label]) => (
              <Reveal key={label}>
                <dt>{label}</dt>
                <dd className="type-stat">
                  {value}
                  <span>+</span>
                </dd>
              </Reveal>
            ))}
          </dl>
          {experiences.length > 0 && (
            <ul className="career-history">
              {experiences.slice(0, 3).map(({ date, company, title }) => (
                <li className="folio-career-row" key={[company, title, date].join('-')}>
                  <div>
                    <h3>{company || title}</h3>
                    {company && <p>{title}</p>}
                  </div>
                  {date && <p className="type-meta">{date}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
