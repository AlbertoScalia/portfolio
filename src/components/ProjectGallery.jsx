// @ts-check
import { useRef, useState } from 'react'
import { CaretLeft, CaretRight, Plus } from '@phosphor-icons/react'
import { useReady } from '../hooks/useReady'
import Media from './ui/Media'
import { Dialog, canDialog, plainClick, ExternalLink } from './Navbar'
import { asset, archiveLink } from '../utils/site'
import { number } from './Reveal'

/** @typedef {(typeof import('../data/projects').projects)[number]} Project */

// Enlarged images and accessible navigation.

/** @typedef {{ file: string; src: string; alt: string }} Photo */

/** @typedef {(direction: -1 | 1) => void} Step */

/**
 * @param {Project} project
 * @returns {Photo[]}
 */
export function galleryItems(project) {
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
export default function ProjectGallery({ project, files }) {
  const [active, setActive] = useState(/** @type {number | null} */ (null))
  const ready = useReady()
  const enabled = ready && canDialog()
  const count = files.length
  const close = () => setActive(null)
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
            <figure className={wide ? 'wide' : undefined} key={file}>
              <a
                href={src}
                aria-label={'Fig. ' + number(index + 1) + ' — Enlarge ' + alt}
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
                      ? '(min-width: 1600px) 1456px, 92vw'
                      : '(max-width: 767px) 92vw, (min-width: 1600px) 708px, 45vw'
                  }
                  fallback={<span>Image unavailable — {alt}</span>}
                />
                <span className="type-meta" aria-hidden="true">
                  <span>Fig. {number(index + 1)}</span>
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
                <p className="type-meta" role="status" aria-label="Image" aria-atomic="true">
                  {active + 1} / {count}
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
