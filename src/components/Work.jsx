// @ts-check
import { useMemo } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowUpRight, Rows, SquaresFour } from '@phosphor-icons/react'
import { projects, featured, disciplines, projectURL, categoryOf } from '../data/projects'
import { filterOf } from '../utils/routes'
import { useReady } from '../hooks/useReady'
import { Index } from './ui/Actions'
import Media from './ui/Media'
import IndexArt from './ui/IndexArt'
import ProjectGallery, { galleryItems } from './ProjectGallery'
import { asset, internal, archiveLink } from '../utils/site'
import { plainClick, ExternalLink } from './Navbar'
import Reveal, { Period, number } from './Reveal'
export { findProject } from '../data/projects'

/** @typedef {(typeof projects)[number]} Project */

// Catalogue and return addresses.

/** @typedef {'discipline' | 'view'} Option */

/** @typedef {'list' | 'grid'} View */

/** @type {Map<string, Project[]>} */
const byGroup = new Map()
for (const project of projects) {
  const group = byGroup.get(project.group)
  if (group) group.push(project)
  else byGroup.set(project.group, [project])
}
const filters = [
  { id: '', label: 'All', count: projects.length },
  ...disciplines.map(({ id, title, label }) => ({
    id,
    label: title || label,
    count: byGroup.get(id)?.length ?? 0,
  })),
]
/** @param {URLSearchParams} query */
function selection(query) {
  const current = filterOf(query)
  return {
    current,
    compact: query.get('view') === 'list',
    visible: current ? (byGroup.get(current) ?? []) : projects,
  }
}
/** @param {unknown} state */
export function archiveReturn(state) {
  const input = state && typeof state === 'object' ? state : {}
  const current = 'filter' in input ? input.filter : undefined
  const filter = filters.find((item) => item.id && item.id === current)
  const list = 'view' in input && input.view === 'list'
  const query = new URLSearchParams()
  if (filter) query.set('discipline', filter.id)
  if (list) query.set('view', 'list')
  const suffix = query.toString()
  return { filter, list, back: '/projects/' + (suffix ? '?' + suffix : '') }
}
/** @param {Project} project */
export function relatedTo(project) {
  const start = projects.findIndex((item) => item.slug === project.slug) + 1
  const rest = projects
    .slice(start)
    .concat(projects.slice(0, start))
    .filter((item) => item.slug !== project.slug)
  return [
    ...rest.filter((item) => item.group === project.group),
    ...rest.filter((item) => item.group !== project.group),
  ].slice(0, 2)
}

// Shared project card and home selection.

const gridSizes = '(max-width: 767px) 92vw, (min-width: 1600px) 708px, 45vw'
const listSizes = '(max-width: 767px) 72px, 112px'
const soloSizes = '(min-width: 1600px) 960px, (min-width: 768px) 60vw, 92vw'

/** @param {{project:Project; className?:string; alt:string; eager:boolean; sizes:string}} props */
function Cover({ project, ...props }) {
  return <Media file={project.image} fallback={<IndexArt project={project} />} {...props} />
}

/** @typedef {{ project: Project; archive?: boolean; featuredCard?: boolean; solo?: boolean; index?: number; filter?: string; compact?: boolean; returnView?: View }} CardProps */

/** @param {CardProps} props */
function ProjectCard({
  project,
  archive = false,
  featuredCard = false,
  solo = false,
  index = 0,
  filter = '',
  compact = false,
  returnView = compact ? 'list' : 'grid',
}) {
  const Title = archive ? 'h2' : 'h3'
  const path = projectURL(project)
  if (!internal(path)) return null
  return (
    <Reveal as="article" className="studio-project-card">
      <Link
        to={path}
        id={'card-' + project.slug}
        className="studio-project-link"
        state={{ filter, view: returnView }}
      >
        <div className="project-cover" data-cursor={compact ? undefined : 'View'}>
          <Cover
            project={project}
            className="project-image"
            alt=""
            eager={(archive && index < (compact ? 5 : 2)) || (featuredCard && index === 0)}
            sizes={compact ? listSizes : solo ? soloSizes : gridSizes}
          />
        </div>
        <div className="studio-project-caption">
          <div className="project-label">
            <Title className="type-project">{project.title}</Title>
            <p>{categoryOf(project)}</p>
          </div>
          <span className="project-open" aria-hidden="true">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

export function SelectedWork() {
  const highlights = featured.length ? featured : projects.slice(0, 4)
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      tabIndex={-1}
      className="site-container studio-section studio-selected"
    >
      <div className="split-heading selection-heading">
        <h2 className="type-section" id="work-title">
          Selected work
        </h2>
        <Link to="/projects/" className="folio-link archive-link">
          All projects
          <ArrowUpRight size={18} aria-hidden />
        </Link>
      </div>
      <div id="project-results" className="studio-project-grid studio-feature-grid">
        {highlights.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            featuredCard
            solo={index === highlights.length - 1 && index % 2 === 0}
          />
        ))}
        {!highlights.length && <p className="wide">No projects have been published yet.</p>}
      </div>
    </section>
  )
}

// Archive controls.

/** @param {{ current: string; compact: boolean; onChange: (key: Option, value: string) => void; ready: boolean }} props */
function ArchiveControls({ current, compact, onChange, ready }) {
  return (
    <div className="archive-tools">
      <div className="work-filters" role="group" aria-label="Filter projects by discipline">
        {filters.map(({ id, label }) => (
          <button
            type="button"
            className="work-filter"
            disabled={!ready}
            key={id}
            aria-pressed={current === id}
            aria-controls="project-results"
            onClick={() => onChange('discipline', id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="work-views" role="group" aria-label="Project layout">
        {
          /** @type {const} */ ([
            [false, 'Grid view', SquaresFour],
            [true, 'List view', Rows],
          ]).map(([isList, label, Icon]) => (
            <button
              key={label}
              type="button"
              title={label}
              aria-label={label}
              aria-controls="project-results"
              aria-pressed={compact === isList}
              disabled={!ready}
              onClick={() => onChange('view', isList ? 'list' : '')}
            >
              <Icon size={22} aria-hidden weight={compact === isList ? 'fill' : 'regular'} />
            </button>
          ))
        }
      </div>
    </div>
  )
}

/** @param {{ initialSearch?: string }} props */
function Archive({ initialSearch = '' }) {
  const [query, setQuery] = useSearchParams()
  const ready = useReady()
  const { current, compact, visible } = selection(
    ready ? query : new URLSearchParams(initialSearch),
  )
  /**
   * @param {Option} key
   * @param {string} value
   */
  function changeOption(key, value) {
    if ((query.get(key) || '') === value && query.getAll(key).length < 2) return
    const next = new URLSearchParams(query)
    if (value) next.set(key, value)
    else next.delete(key)
    setQuery(next, { replace: true, preventScrollReset: true })
  }

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      tabIndex={-1}
      className="site-container page-shell studio-archive"
    >
      <div className="split-heading">
        <h1 id="work-title" className="studio-page-title">
          Projects
          <Period />
        </h1>
        <p className="type-meta work-result" role="status" aria-atomic="true">
          {number(visible.length)} of {number(projects.length)}{' '}
          {projects.length === 1 ? 'project' : 'projects'}
          {current && ' · ' + filters.find((item) => item.id === current)?.label}
          <span className="sr-only">{compact ? ', list view' : ', grid view'}</span>
        </p>
      </div>
      <ArchiveControls current={current} compact={compact} onChange={changeOption} ready={ready} />
      <div
        id="project-results"
        className={compact ? 'studio-project-list' : 'studio-project-grid studio-archive-grid'}
      >
        {visible.map((project, index) => (
          <ProjectCard
            archive
            key={project.slug}
            filter={current}
            project={project}
            compact={compact}
            index={index}
          />
        ))}
        {!visible.length && (
          <div className="wide work-empty">
            <p>
              {current
                ? 'No projects in this discipline yet.'
                : 'No projects have been published yet.'}
            </p>
            {current && (
              <button
                className="text-link"
                type="button"
                onClick={() => changeOption('discipline', '')}
              >
                Show all projects
              </button>
            )}
          </div>
        )}
      </div>
      {archiveLink && (
        <div className="studio-work-end">
          <ExternalLink href={archiveLink} className="site-action">
            Full archive on Behance
          </ExternalLink>
        </div>
      )}
    </section>
  )
}

// Case study.

/** @param {{ project: Project }} props */
export function ProjectDetail({ project: p }) {
  const { pathname, search, state } = useLocation()
  const { filter, list, back } = archiveReturn(state)
  const related = relatedTo(p)
  const files = useMemo(() => galleryItems(p), [p])
  const roles = (p.badges || []).filter(Boolean)
  const sections = /** @type {const} */ ([
    ['The challenge', p.constraint],
    ['Design decisions', p.process],
    ['Outcome', p.outcome],
  ])

  return (
    <article className="site-container page-shell studio-case">
      <nav className="case-nav" aria-label="Project">
        <Link to={back} className="folio-link">
          <ArrowLeft size={17} aria-hidden />
          {filter ? filter.label + ' projects' : 'All projects'}
        </Link>
        {files.length > 0 && (
          <Link
            className="folio-link case-jump"
            to={{ pathname, search, hash: '#project-gallery' }}
            state={state}
            preventScrollReset
            onClick={(event) => {
              if (!plainClick(event) || window.location.hash !== '#project-gallery') return
              const target = document.getElementById('project-gallery')
              target?.focus({ preventScroll: true })
              target?.scrollIntoView({ block: 'start' })
            }}
          >
            Project details <ArrowDown size={17} aria-hidden />
          </Link>
        )}
      </nav>
      <Index name="Case study" detail={categoryOf(p)} />
      <h1 className="studio-page-title studio-case-title">
        {p.title}
        {!/[.!?…]$/.test(p.title) && <Period />}
      </h1>
      {(p.subtitle || roles.length > 0) && (
        <div className="case-brief">
          {p.subtitle && <p className="case-intro">{p.subtitle}</p>}
          {roles.length > 0 && (
            <div className="case-role">
              <h2 className="type-meta">My role</h2>
              <p>{roles.join(' / ')}</p>
            </div>
          )}
        </div>
      )}
      <figure className="studio-case-cover">
        <Cover
          project={p}
          alt={asset(p.image)?.alt || [p.title, ...roles].join(', ')}
          eager
          sizes="(min-width: 1600px) 1456px, 92vw"
        />
      </figure>
      {p.credit && (
        <section className="case-section">
          <h2 className="type-meta">Credits</h2>
          <div className="reading-copy">{p.credit}</div>
        </section>
      )}
      {sections.map(
        ([label, copy]) =>
          copy && (
            <Reveal as="section" className="case-section" key={label}>
              <h2 className="type-meta">{label}</h2>
              <p>{copy}</p>
            </Reveal>
          ),
      )}
      <ProjectGallery key={p.slug} project={p} files={files} />
      <section className="studio-related" aria-labelledby="more-projects">
        <div className="split-heading">
          <h2 className="type-section" id="more-projects">
            {related.length ? 'More projects' : 'Get in touch'}
          </h2>
          <Link className="folio-button" to="/contact/?intent=project">
            Discuss a project <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>
        {related.length > 0 && (
          <div className="studio-project-grid">
            {related.map((next) => (
              <ProjectCard
                key={next.slug}
                project={next}
                filter={filter?.id || ''}
                returnView={list ? 'list' : 'grid'}
              />
            ))}
          </div>
        )}
      </section>
    </article>
  )
}

/** @param {{ archive?: boolean; initialSearch?: string }} props */
export default function Work({ archive = false, initialSearch = '' }) {
  return archive ? <Archive initialSearch={initialSearch} /> : <SelectedWork />
}