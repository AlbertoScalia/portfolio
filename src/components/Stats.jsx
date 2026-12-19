import { experiences } from '../data/profile'
import { Action, Index } from './ui/Actions'
import Reveal from './Reveal'

const highlights = [
  ['50', 'Editorial and brand projects'],
  ['12', 'Publishers and academic institutions'],
]

export default function Stats() {
  return (
    <section
      id="experience"
      aria-labelledby="stats-title"
      className="on-dark studio-section stats-section"
    >
      <div className="site-container">
        <Index number="04" name="Experience" detail="Selected roles" />
        <div className="split-heading">
          <h2 id="stats-title" className="type-display">
            Experience
            <span className="hero-period" aria-hidden>
              .
            </span>
          </h2>
          <Action to="/bio/">Full CV</Action>
        </div>
        <dl className="stats-grid">
          {highlights.map(([value, label], index) => (
            <Reveal key={label} delay={index * 0.06}>
              <dt className="type-meta">{label}</dt>
              <dd className="type-stat">
                {value}
                <span>+</span>
              </dd>
            </Reveal>
          ))}
        </dl>
        {experiences.slice(0, 3).map(({ date, company, title }) => (
          <Reveal as="article" className="folio-career-row" key={[company, title, date].join('-')}>
            <p className="type-meta">{date}</p>
            <h3 className="type-project">{company || title}</h3>
            {company && <p>{title}</p>}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
