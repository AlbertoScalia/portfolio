import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Printer } from '@phosphor-icons/react'
import { skillCategories, education, experiences } from '../data/profile'
import { CV_URL, CV_FILE, NAME, EMAIL } from '../utils/site'
import { Heading, Action } from '../components/ui/Actions'
import { useReady } from '../hooks/useReady'

function EntryDetails({ item }) {
  if (item.groups) {
    return item.groups.map(({ label, items }) => (
      <div key={label}>
        <h3 className="type-meta">{label}</h3>
        <ul className="skills">
          {items.map((value) => (
            <li key={value}>{value}</li>
          ))}
        </ul>
      </div>
    ))
  }
  return (
    <>
      {item.sub && <p className="cv-subtitle">{item.sub}</p>}
      {item.place && <p className="text-sm">{item.place}</p>}
      {item.points?.length > 0 && (
        <ul className="cv-points">
          {item.points.map(([key, text]) => (
            <li key={key}>{text}</li>
          ))}
        </ul>
      )}
    </>
  )
}

function Entries({ id, items, title }) {
  const [expanded, setExpanded] = useState(() => new Set([0]))
  const ready = useReady()
  if (!items.length) return null
  const all = expanded.size === items.length
  const action = all ? 'Collapse all' : 'Expand all'

  function syncEntry(index, open) {
    setExpanded((previous) => {
      if (previous.has(index) === open) return previous
      const next = new Set(previous)
      if (open) next.add(index)
      else next.delete(index)
      return next
    })
  }

  return (
    <section className="cv-block" aria-labelledby={id + '-title'} id={id}>
      <div className="split-heading">
        <h2 className="type-section" id={id + '-title'}>
          {title}
        </h2>
        {ready && items.length > 1 && (
          <button
            type="button"
            className="text-link"
            onClick={() => setExpanded(all ? new Set() : new Set(items.keys()))}
            aria-label={action + ' — ' + title}
            aria-controls={id + '-entries'}
          >
            {action}
          </button>
        )}
      </div>
      <div id={id + '-entries'}>
        {items.map((item, index) => (
          <details
            key={[item.title, item.date, index].join('-')}
            open={expanded.has(index)}
            onToggle={(event) => syncEntry(index, event.currentTarget.open)}
          >
            <summary>
              {item.date && <span className="type-meta">{item.date}</span>}
              <span className="type-project">{item.title}</span>
              <span className="cv-indicator" aria-hidden="true" />
            </summary>
            <div id={id + '-' + index} className="cv-details">
              <EntryDetails item={item} />
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

export default function Bio() {
  const ready = useReady()
  const page = useRef(null)

  useEffect(() => {
    let closed = null
    function prepare() {
      if (closed || !page.current) return
      closed = page.current.querySelectorAll('.cv-block details:not([open])')
      closed.forEach((entry) => {
        entry.open = true
      })
    }
    function restore() {
      closed?.forEach((entry) => {
        entry.open = false
      })
      closed = null
    }
    window.addEventListener('beforeprint', prepare)
    window.addEventListener('afterprint', restore)
    return () => {
      window.removeEventListener('beforeprint', prepare)
      window.removeEventListener('afterprint', restore)
    }
  }, [])

  return (
    <div className="site-container page-shell bio-page" ref={page}>
      <div className="print-heading">
        <strong>{NAME}</strong>
        <p>Visual Designer{EMAIL && ' · ' + EMAIL}</p>
      </div>
      <Heading label="Profile / Curriculum vitae" title="About me">
        <p>
          I’m Alberto Scalia, a visual designer based in Italy. I work with publishers, brands and
          design teams on print and digital projects.
        </p>
        {CV_URL ? (
          <Action primary href={CV_URL} download={CV_FILE} icon={ArrowDown}>
            Download CV (PDF)
          </Action>
        ) : (
          ready && (
            <Action type="button" primary icon={Printer} onClick={() => window.print()}>
              Print or save CV
            </Action>
          )
        )}
      </Heading>
      <div className="bio-grid">
        {skillCategories.length > 0 && (
          <aside className="bio-sidebar on-dark" aria-label="Skills and tools">
            <Entries items={skillCategories} id="skills" title="Skills & tools" />
          </aside>
        )}
        <div className={skillCategories.length ? 'bio-history' : 'bio-history wide'}>
          <Entries items={experiences} id="exp" title="Experience" />
          <Entries items={education} id="edu" title="Education & training" />
          <Action to="/contact/?intent=role" primary>
            Discuss a role
          </Action>
        </div>
      </div>
    </div>
  )
}
