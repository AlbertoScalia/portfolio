// @ts-check
import { useCallback, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  Plus,
  Rows,
  SquaresFour,
} from '@phosphor-icons/react'
import { projects, featured, disciplines, projectURL, numberOf, categoryOf } from '../data/projects'
import { filterOf } from '../utils/routes'
import { useReady } from '../hooks/useReady'
import { Index } from './ui/Actions'
import Media from './ui/Media'
import IndexArt from './ui/IndexArt'
import {
  archiveMeta,
  projectMeta,
  usePageHead,
  asset,
  internal,
  archiveLink,
  plainClick,
  Dialog,
  canDialog,
  ExternalLink,
} from './Navbar'
import Reveal, { PageBoundary, Period, number } from './Reveal'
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
  const id = filterOf(query)
  const current = filters.some((item) => item.id === id) && id ? id : ''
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
  const start = projects.findIndex((item) => item.slug === project.slug)
  /** @type {Project[]} */
  const same = []
  /** @type {Project[]} */
  const others = []
  for (let offset = 1; offset <= projects.length && same.length < 2; offset++) {
    const item = projects[(start + offset) % projects.length]
    if (!item || item.slug === project.slug) continue
    if (item.group === project.group) same.push(item)
    else if (others.length < 2) others.push(item)
  }
  return same.concat(others).slice(0, 2)
}

// Shared project card and home selection.

/**
 * @param {boolean} compact
 * @param {boolean} featuredCard
 * @param {number} index
 * @param {boolean} solo
 */
function coverSizes(compact, featuredCard, index, solo) {
  if (solo) return '(min-width: 1600px) 960px, (min-width: 768px) 60vw, 92vw'
  if (compact) return '(max-width: 767px) 76px, 128px'
  if (!featuredCard) return '(max-width: 767px) 92vw, (min-width: 1600px) 718px, 45vw'
  const large = index % 4 === 0 || index % 4 === 3
  return (
    '(max-width: 767px) 92vw, (max-width: 1023px) 45vw, ' +
    (large ? '(min-width: 1600px) 844px, 53vw' : '(min-width: 1600px) 592px, 37vw')
  )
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
  const cover = asset(project.image)
  return (
    <Reveal as="article" className="studio-project-card">
      <Link
        to={path}
        id={'card-' + project.slug}
        className="studio-project-link"
        state={{ filter, view: returnView }}
      >
        <div className="project-cover" data-cursor={compact ? undefined : 'View'}>
          {cover ? (
            <Media
              file={project.image}
              alt=""
              eager={(archive && index < (compact ? 5 : 2)) || (featuredCard && index === 0)}
              className="project-image"
              sizes={coverSizes(compact, featuredCard, index, solo)}
              fallback={<IndexArt project={project} />}
            />
          ) : (
            <IndexArt project={project} />
          )}
        </div>
        <div className="studio-project-caption">
          <div>
            <p className="type-meta">
              <span className="caption-number" aria-hidden>
                {numberOf(project)}
              </span>
              {categoryOf(project)}
            </p>
            <Title className="type-project">{project.title}</Title>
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
          {projects.length > 0 && <span className="project-count"> ({projects.length})</span>}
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

/** @param {{ current: string; compact: boolean; visibleCount: number; onChange: (key: Option, value: string) => void; ready: boolean }} props */
function ArchiveControls({ current, compact, visibleCount, onChange, ready }) {
  return (
    <div className="archive-tools">
      <div className="work-filters" role="group" aria-label="Filter projects by discipline">
        {filters.map(({ id, label, count }) => (
          <button
            type="button"
            className="work-filter"
            disabled={!ready}
            key={id}
            aria-pressed={current === id}
            aria-controls="project-results"
            onClick={() => onChange('discipline', id)}
          >
            {label} <span aria-hidden>{number(count)}</span>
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
      <p role="status" aria-atomic="true" className="type-meta work-result">
        {visibleCount} of {projects.length} {projects.length === 1 ? 'project' : 'projects'}
        {current && ' · ' + filters.find(({ id }) => id === current)?.label}
        <span className="sr-only">{compact ? ', list view' : ', grid view'}</span>
      </p>
    </div>
  )
}

const metadata = archiveMeta(projects.map((p) => ({ name: p.title, path: projectURL(p) })))
/** @param {{ initialSearch?: string }} props */
function Archive({ initialSearch = '' }) {
  usePageHead(metadata)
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
        <p className="reading-copy">
          Browse by discipline or switch to the list for a quick overview.
        </p>
      </div>
      <ArchiveControls
        current={current}
        compact={compact}
        visibleCount={visible.length}
        onChange={changeOption}
        ready={ready}
      />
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

// Enlarged images and accessible navigation.

/** @typedef {{ file: string; src: string; alt: string }} Photo */

/** @typedef {(direction: -1 | 1) => void} Step */

/**
 * @param {Project} project
 * @returns {Photo[]}
 */
function galleryItems(project) {
  const available = [...new Set(project.details ?? [])].flatMap((file) => {
    const data = asset(file)
    return data ? [{ file, ...data }] : []
  })
  return available.map(({ file, src, alt }, index) => ({
    file,
    src,
    alt: alt?.trim() || project.title + ', detail ' + (index + 1) + ' of ' + available.length,
  }))
}
/** @param {{ photo: Photo; onNavigate: Step }} props */
function GalleryImage({ photo, onNavigate }) {
  const [status, setStatus] = useState(/** @type {'loading' | 'ready' | 'error'} */ ('loading'))
  const start = useRef(/** @type {{ x: number; y: number } | null} */ (null))
  /** @param {import('react').TouchEvent<HTMLDivElement>} event */
  function swipe(event) {
    const from = start.current
    start.current = null
    const to = event.changedTouches[0]
    if (
      !from ||
      !to ||
      event.touches.length ||
      event.changedTouches.length !== 1 ||
      (window.visualViewport?.scale ?? 1) > 1
    )
      return
    const dx = to.clientX - from.x,
      dy = to.clientY - from.y
    if (Math.abs(dx) >= 48 && Math.abs(dx) >= Math.abs(dy) * 1.5) onNavigate(dx < 0 ? 1 : -1)
  }
  return (
    <div
      className="lightbox-stage"
      onTouchStart={(event) => {
        const touch = event.touches[0]
        start.current =
          touch && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
      }}
      onTouchCancel={() => {
        start.current = null
      }}
      onTouchEnd={swipe}
    >
      {status !== 'ready' && (
        <p role="status">
          {status === 'error'
            ? 'Image unavailable. Try opening the original file.'
            : 'Loading image…'}
        </p>
      )}
      {status !== 'error' && (
        <img
          className="lightbox-image"
          src={photo.src}
          alt={photo.alt}
          decoding="async"
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
        />
      )}
    </div>
  )
}
/** @param {{ project: Project; files: readonly Photo[] }} props */
function ProjectGallery({ project, files }) {
  const [active, setActive] = useState(/** @type {number | null} */ (null))
  const ready = useReady()
  const enabled = ready && canDialog()
  const count = files.length
  const close = useCallback(() => setActive(null), [])
  /** @type {Step} */
  const step = (direction) =>
    setActive((i) => (i === null || count < 2 ? i : (i + direction + count) % count))
  const current = active === null ? undefined : files[active]
  if (!count)
    return archiveLink ? (
      <section className="case-section" aria-labelledby="project-gallery">
        <h2 id="project-gallery" className="type-meta">
          Portfolio
        </h2>
        <ExternalLink href={archiveLink} className="site-action">
          Explore the portfolio on Behance
        </ExternalLink>
      </section>
    ) : null
  return (
    <section aria-labelledby="project-gallery" className="case-gallery">
      <div className="split-heading">
        <h2 className="type-section" id="project-gallery" tabIndex={-1}>
          Project details
        </h2>
        <p className="type-meta">
          {number(count)} {count === 1 ? 'image' : 'images'}
        </p>
      </div>
      <div className="gallery-grid">
        {files.map(({ file, src, alt }, index) => {
          const wide = index === 0 || (count % 2 === 0 && index === count - 1)
          return (
            <figure className={wide ? 'wide' : ''} key={file}>
              <a
                href={src}
                aria-haspopup={enabled ? 'dialog' : undefined}
                onClick={(event) => {
                  if (!enabled || !plainClick(event)) return
                  event.preventDefault()
                  event.currentTarget.focus({ preventScroll: true })
                  setActive(index)
                }}
              >
                <Media
                  file={file}
                  alt={alt}
                  sizes={
                    wide
                      ? '(min-width: 1600px) 1472px, 92vw'
                      : '(max-width: 767px) 92vw, (min-width: 1600px) 718px, 45vw'
                  }
                  fallback={<span>Image unavailable — {alt}</span>}
                />
                <span className="type-meta">
                  <span>
                    <span className="sr-only">Enlarge detail </span>
                    <span aria-hidden>Fig. </span>
                    {number(index + 1)}
                  </span>
                  <Plus aria-hidden size={18} />
                </span>
              </a>
            </figure>
          )
        })}
      </div>
      <Dialog
        id="gallery-dialog"
        title={project.title}
        open={Boolean(current)}
        onClose={close}
        onNavigate={step}
      >
        {current && active !== null && (
          <>
            <GalleryImage key={current.file} photo={current} onNavigate={step} />
            <div className="lightbox-toolbar">
              <div className="gallery-controls">
                {count > 1 && (
                  <button
                    className="icon-button"
                    type="button"
                    aria-label="Previous image"
                    onClick={() => step(-1)}
                  >
                    <CaretLeft aria-hidden size={20} />
                  </button>
                )}
                <p className="type-meta" role="status" aria-atomic="true">
                  <span className="sr-only">Image </span>
                  {number(active + 1)} / {number(count)}
                  <span className="sr-only"> — {current.alt}</span>
                </p>
                {count > 1 && (
                  <button
                    className="icon-button"
                    type="button"
                    aria-label="Next image"
                    onClick={() => step(1)}
                  >
                    <CaretRight aria-hidden size={20} />
                  </button>
                )}
              </div>
              <ExternalLink href={current.src} className="text-link">
                Original file
              </ExternalLink>
            </div>
          </>
        )}
      </Dialog>
    </section>
  )
}

// Case study.

/** @param {{ project: Project }} props */
function CaseStudy({ project: p }) {
  const { pathname, search, state } = useLocation()
  const meta = useMemo(() => projectMeta(p, projectURL(p)), [p])
  usePageHead(meta)
  const { filter, list, back } = archiveReturn(state)
  const related = relatedTo(p)
  const original = asset(p.image)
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
              if (!plainClick(event)) return
              // A native hash change can drop the archive state in BrowserRouter.
              // Focus here as well when the host does not mount PortfolioMain.
              const target = document.getElementById('project-gallery')
              target?.focus({ preventScroll: true })
              target?.scrollIntoView({ block: 'start' })
            }}
          >
            Project details ({files.length}) <ArrowDown size={17} aria-hidden />
          </Link>
        )}
      </nav>
      <Index
        number={numberOf(p) + ' / ' + number(projects.length)}
        name="Case study"
        detail={categoryOf(p)}
      />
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
        {original ? (
          <Media
            file={p.image}
            alt={original.alt || [p.title, ...roles].join(', ')}
            eager
            sizes="(min-width: 1600px) 1472px, 92vw"
            fallback={<IndexArt project={p} />}
          />
        ) : (
          <IndexArt project={p} />
        )}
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

/** @param {{ project: Project }} props */
export function ProjectDetail({ project }) {
  return (
    <PageBoundary>
      <CaseStudy project={project} />
    </PageBoundary>
  )
}

/** @param {{ archive?: boolean; initialSearch?: string }} props */
export default function Work({ archive = false, initialSearch = '' }) {
  return archive ? (
    <PageBoundary>
      <Archive initialSearch={initialSearch} />
    </PageBoundary>
  ) : (
    <SelectedWork />
  )
}
