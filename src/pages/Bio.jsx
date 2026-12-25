// @ts-check
import { useEffect, useRef, useState } from 'react'
import { Printer } from '@phosphor-icons/react/Printer'
import { skillCategories, education, experiences } from '../data/profile'
import { CV_FILE, NAME, cvLink as CV_URL, contactEmail as EMAIL } from '../utils/site'
import { Heading, Action } from '../components/ui/Actions'
import { useReady } from '../hooks/useReady'

/** @typedef {{ readonly title: string; readonly date?: string; readonly company?: string; readonly sub?: import('react').ReactNode; readonly place?: string; readonly points?: readonly (readonly string[])[]; readonly groups?: readonly { label: string; items: readonly string[] }[] }} Entry */

/** @param {{ item: Entry }} props */
function EntryDetails({ item }) {
  if (item.groups) {
    return item.groups.map(({ label, items }) => (
      <div key={label}>
        <h3 className="type-meta">{label}</h3>
        <ul className="skills" role="list">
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
      {item.points && item.points.length > 0 && (
        <ul className="cv-points">
          {item.points.map(([key, text]) => (
            <li key={key}>{text}</li>
          ))}
        </ul>
      )}
    </>
  )
}

/** @param {{ id: string; items: readonly Entry[]; title: string }} props */
function Entries({ id, items, title }) {
  const container = useRef(/** @type {HTMLDivElement | null} */ (null))
  const [all, setAll] = useState(items.length === 1)
  const ready = useReady()
  if (!items.length) return null
  const action = all ? 'Collapse all' : 'Expand all'

  function sync() {
    const root = container.current
    if (root) setAll(!root.querySelector('details:not([open])'))
  }
  function toggleAll() {
    const root = container.current
    if (!root) return
    const next = Boolean(root.querySelector('details:not([open])'))
    root.querySelectorAll('details').forEach((node) => {
      if (node.open !== next) node.open = next
    })
    setAll(next)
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
            onClick={toggleAll}
            aria-label={action + ' — ' + title}
            aria-controls={id + '-entries'}
            aria-expanded={all}
          >
            {action}
          </button>
        )}
      </div>
      <div ref={container} id={id + '-entries'} className="cv-entries">
        {items.map((item, index) => (
          <details
            key={[item.title, item.date, index].join('-')}
            open={index === 0}
            className={item.date ? 'cv-dated' : undefined}
            onToggle={sync}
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
  const page = useRef(/** @type {HTMLElement | null} */ (null))

  useEffect(() => {
    /** @type {Set<HTMLDetailsElement>} */
    const closed = new Set()
    function prepare() {
      page.current?.querySelectorAll('details').forEach((entry) => {
        if (entry.open) return
        closed.add(entry)
        entry.open = true
      })
    }
    function restore() {
      closed.forEach((entry) => {
        entry.open = false
      })
      closed.clear()
    }
    window.addEventListener('beforeprint', prepare)
    window.addEventListener('afterprint', restore)
    return () => {
      window.removeEventListener('beforeprint', prepare)
      window.removeEventListener('afterprint', restore)
      closed.clear()
    }
  }, [])

  return (
    <article className="site-container page-shell bio-page" ref={page}>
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
          <Action primary href={CV_URL} download={CV_FILE}>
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
          <aside className="bio-sidebar" aria-label="Skills and tools">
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
    </article>
  )
}
