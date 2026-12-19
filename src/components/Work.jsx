import { useCallback, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Rows,
  SquaresFour,
} from '@phosphor-icons/react'
import config, { ARCHIVE } from '../utils/site'
import { disciplines, projects, featured, categoryOf, projectURL, numberOf } from '../data/projects'
import { filterOf } from '../utils/routes'
import { useReady } from '../hooks/useReady'
import { Action, Index } from './ui/Actions'
import Media from './ui/Media'
import IndexArt from './ui/IndexArt'
import Modal from './ui/Modal'
import Reveal from './Reveal'

export { findProject } from '../data/projects'

const number = (n) => String(n).padStart(2, '0')
const filters = [{ id: '', title: 'All' }, ...disciplines].map(({ id, title, label }) => ({
  id,
  label: title || label,
  count: id ? projects.filter((project) => project.group === id).length : projects.length,
}))

function coverSizes(compact, featuredCard, index) {
  if (compact) return '(max-width: 767px) 76px, 128px'
  if (!featuredCard) return '(max-width: 767px) 92vw, (min-width: 1600px) 718px, 45vw'
  const large = index % 4 === 0 || index % 4 === 3
  return (
    '(max-width: 767px) 92vw, (max-width: 1023px) 45vw, ' +
    (large ? '(min-width: 1600px) 844px, 53vw' : '(min-width: 1600px) 592px, 37vw')
  )
}

function ProjectCard({
  project,
  archive = false,
  featuredCard = false,
  index = 0,
  filter = '',
  compact = false,
  returnView = compact ? 'list' : 'grid',
}) {
  const Title = archive ? 'h2' : 'h3'
  return (
    <Reveal as="article" className="studio-project-card">
      <Link
        to={projectURL(project)}
        id={'card-' + project.slug}
        className="studio-project-link"
        state={{ filter, view: returnView }}
        data-cursor={compact ? undefined : 'View'}
      >
        <div className="project-cover">
          <Media
            file={project.image}
            alt=""
            eager={archive && index < (compact ? 5 : 2)}
            className="project-image"
            sizes={coverSizes(compact, featuredCard, index)}
            fallback={<IndexArt project={project} />}
          />
          {!compact && !featuredCard && config.media[project.image] && (
            <span className="folio-cover-number type-meta" aria-hidden>
              /{numberOf(project)}
            </span>
          )}
        </div>
        <div className="studio-project-caption">
          <div>
            <p className="type-meta">
              {compact && !featuredCard && <span aria-hidden>/{numberOf(project)} · </span>}
              {categoryOf(project)}
            </p>
            <Title className="type-project">{project.title}</Title>
          </div>
          <ArrowUpRight size={26} aria-hidden />
        </div>
      </Link>
    </Reveal>
  )
}

function GalleryImage({ src, alt, onNavigate }) {
  const [failed, setFailed] = useState(false)
  const start = useRef(null)

  function swipe(event) {
    const origin = start.current
    start.current = null
    if (!origin || event.touches.length || event.changedTouches.length !== 1) return
    const end = event.changedTouches[0]
    const dx = end.clientX - origin.clientX
    const dy = end.clientY - origin.clientY
    if (window.visualViewport?.scale > 1 || Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5)
      return
    event.stopPropagation()
    onNavigate(dx < 0 ? 1 : -1)
  }

  return (
    <div
      className="lightbox-stage"
      onTouchStart={(event) => {
        start.current = event.touches.length === 1 ? event.touches[0] : null
      }}
      onTouchCancel={() => {
        start.current = null
      }}
      onTouchEnd={swipe}
    >
      {failed ? (
        <p role="status">Image unavailable. Try opening the original file.</p>
      ) : (
        <img
          src={src}
          alt={alt}
          className="lightbox-image"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

function ProjectGallery({ project, files }) {
  const [active, setActive] = useState(null)
  const ready = useReady()
  const count = files.length
  const close = useCallback(() => setActive(null), [])
  const step = useCallback(
    (direction) => {
      setActive((index) =>
        index === null || count < 2 ? index : (index + direction + count) % count,
      )
    },
    [count],
  )

  if (!count) {
    return ARCHIVE ? (
      <section className="case-section" aria-labelledby="project-gallery">
        <h2 id="project-gallery" className="type-meta">
          Portfolio
        </h2>
        <Action href={ARCHIVE} target="_blank" rel="noopener noreferrer">
          Explore the portfolio on Behance
        </Action>
      </section>
    ) : null
  }

  const alt = (i) => config.media[files[i]].alt || `${project.title}, detail ${i + 1} of ${count}`
  const selected = active === null ? null : config.media[files[active]]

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
        {files.map((file, i) => {
          const wide = i === 0 || (count % 2 === 0 && i === count - 1)
          return (
            <figure className={wide ? 'wide' : ''} key={file}>
              <a
                href={config.media[file].src}
                aria-haspopup={ready ? 'dialog' : undefined}
                onClick={(event) => {
                  if (
                    !ready ||
                    event.defaultPrevented ||
                    event.button !== 0 ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return
                  event.preventDefault()
                  event.currentTarget.focus({ preventScroll: true })
                  setActive(i)
                }}
              >
                <Media
                  file={file}
                  alt={alt(i)}
                  sizes={
                    wide
                      ? '(min-width: 1600px) 1472px, 92vw'
                      : '(max-width: 767px) 92vw, (min-width: 1600px) 718px, 45vw'
                  }
                  fallback={<span>Image unavailable</span>}
                />
                <span className="type-meta">
                  Enlarge detail {number(i + 1)} <ArrowUpRight aria-hidden size={17} />
                </span>
              </a>
            </figure>
          )
        })}
      </div>
      <Modal
        open={Boolean(selected)}
        id="gallery-dialog"
        title={project.title}
        onClose={close}
        onNavigate={step}
      >
        {selected && (
          <>
            <GalleryImage
              key={files[active]}
              src={selected.src}
              alt={alt(active)}
              onNavigate={step}
            />
            <div className="lightbox-toolbar">
              <div className="gallery-controls">
                {count > 1 && (
                  <button
                    type="button"
                    className="icon-button"
                    aria-label="Previous image"
                    onClick={() => step(-1)}
                  >
                    <ArrowLeft aria-hidden size={20} />
                  </button>
                )}
                <p className="type-meta" role="status" aria-atomic="true">
                  <span className="sr-only">Image </span>
                  {number(active + 1)} / {number(count)}
                  <span className="sr-only"> — {alt(active)}</span>
                </p>
                {count > 1 && (
                  <button
                    type="button"
                    className="icon-button"
                    aria-label="Next image"
                    onClick={() => step(1)}
                  >
                    <ArrowRight aria-hidden size={20} />
                  </button>
                )}
              </div>
              <a
                href={selected.src}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Original file <ArrowUpRight aria-hidden size={16} className="inline-block" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </>
        )}
      </Modal>
    </section>
  )
}

function relatedTo(project) {
  const index = projects.findIndex((item) => item.slug === project.slug)
  const next = [...projects.slice(index + 1), ...projects.slice(0, Math.max(index, 0))]
  return [
    ...next.filter((item) => item.group === project.group),
    ...next.filter((item) => item.group !== project.group),
  ].slice(0, 2)
}

export function ProjectDetail({ project: p }) {
  const { state } = useLocation()
  const filter = filters.find((item) => item.id && item.id === state?.filter)
  const list = state?.view === 'list'
  const query = new URLSearchParams()
  if (filter) query.set('discipline', filter.id)
  if (list) query.set('view', 'list')
  const suffix = query.toString()
  const back = '/projects/' + (suffix ? '?' + suffix : '')
  const related = relatedTo(p)
  const original = config.media[p.image]
  const files = [...new Set(p.details || [])].filter((file) => config.media[file]?.src)
  const roles = (p.badges || []).filter(Boolean)
  const sections = [
    ['The challenge', p.constraint],
    ['Design decisions', p.process],
    ['Outcome', p.outcome],
  ]

  return (
    <article className="site-container page-shell studio-case">
      <div className="case-nav">
        <Action icon={ArrowLeft} to={back} className="studio-back">
          {filter ? filter.label + ' projects' : 'All projects'}
        </Action>
        {files.length > 0 && (
          <a href="#project-gallery" className="case-jump">
            Project details <ArrowDown aria-hidden size={18} />
          </a>
        )}
      </div>
      <Index
        number={numberOf(p) + ' / ' + number(projects.length)}
        name="Case study"
        detail={categoryOf(p)}
      />
      <h1 className="studio-page-title studio-case-title">
        {p.title}
        {!/[.!?…]$/.test(p.title) && (
          <span aria-hidden className="hero-period">
            .
          </span>
        )}
      </h1>
      {p.subtitle && <p className="case-intro">{p.subtitle}</p>}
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
      {(roles.length > 0 || p.credit) && (
        <section className="case-section">
          <h2 className="type-meta">{roles.length ? 'My role' : 'Credits'}</h2>
          <div>
            {roles.length > 0 && <p className="type-project">{roles.join(' / ')}</p>}
            {p.credit && <p className="mt-3">{p.credit}</p>}
          </div>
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
          <Action to="/contact/?intent=project" primary>
            Discuss a project
          </Action>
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
        {[
          [false, 'Grid view', SquaresFour],
          [true, 'List view', Rows],
        ].map(([isList, label, Icon]) => (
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
        ))}
      </div>
      <p role="status" aria-atomic="true" className="type-meta work-result">
        Showing {visibleCount} of {projects.length} projects
        {current && ' · ' + filters.find(({ id }) => id === current)?.label}
      </p>
    </div>
  )
}

export default function Work({ archive = false }) {
  const [query, setQuery] = useSearchParams()
  const ready = useReady()
  const current = archive && ready ? filterOf(query) || '' : ''
  const compact = archive && ready && query.get('view') === 'list'
  const visible = archive ? projects.filter((p) => !current || p.group === current) : featured
  const Title = archive ? 'h1' : 'h2'

  function changeOption(key, value) {
    if ((query.get(key) || '') === value) return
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
      className={
        'site-container ' +
        (archive ? 'page-shell studio-archive' : 'studio-section studio-selected')
      }
    >
      <Index
        number={archive ? number(projects.length) + ' works' : undefined}
        name={archive ? 'Archive' : 'Projects'}
        detail={archive ? 'All disciplines' : 'Selection'}
      />
      <div className="split-heading">
        <Title id="work-title" className={archive ? 'studio-page-title' : 'type-display'}>
          {archive ? 'Projects' : 'Selected work'}
          <span aria-hidden className="hero-period">
            .
          </span>
        </Title>
        <p className="reading-copy">
          {archive
            ? 'Browse by discipline or open a project to see the brief, the design decisions and the outcome.'
            : 'A selection of digital products, publications, visual identities and packaging.'}
        </p>
      </div>
      {archive && (
        <ArchiveControls
          current={current}
          compact={compact}
          visibleCount={visible.length}
          onChange={changeOption}
          ready={ready}
        />
      )}
      <div
        id="project-results"
        className={
          compact
            ? 'studio-project-list'
            : 'studio-project-grid ' + (archive ? 'studio-archive-grid' : 'studio-feature-grid')
        }
      >
        {visible.map((project, index) => (
          <ProjectCard
            archive={archive}
            key={project.slug}
            filter={current}
            project={project}
            featuredCard={!archive}
            compact={compact}
            index={index}
          />
        ))}
        {archive && !visible.length && (
          <div className="wide work-empty">
            <p>No projects in this discipline yet.</p>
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
      {(!archive || ARCHIVE) && (
        <div className="studio-work-end">
          {archive ? (
            <Action href={ARCHIVE} target="_blank" rel="noopener noreferrer">
              Full archive on Behance
            </Action>
          ) : (
            <Action to="/projects/" primary>
              All projects
            </Action>
          )}
        </div>
      )}
    </section>
  )
}