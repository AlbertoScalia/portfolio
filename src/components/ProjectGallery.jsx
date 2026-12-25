// @ts-check
import { useCallback, useState } from 'react'
import { CaretLeft } from '@phosphor-icons/react/CaretLeft'
import { CaretRight } from '@phosphor-icons/react/CaretRight'
import { useReady } from '../hooks/useReady'
import Media from './ui/Media'
import { Dialog, canDialog, plainClick, ExternalLink } from './Navbar'
import { asset, archiveLink } from '../utils/site'
import { useSwipe } from './Reveal'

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
  const source = asset(photo.file)
  const variants =
    source && 'webp' in source && typeof source.webp === 'string' ? source.webp : undefined
  const [status, setStatus] = useState(/** @type {'loading' | 'ready' | 'error'} */ ('loading'))
  const swipe = useSwipe(onNavigate)
  return (
    <div className="lightbox-stage" {...swipe}>
      {status !== 'ready' && (
        <p role="status">
          {status === 'error' ? 'Image unavailable.' : 'Loading image…'}
        </p>
      )}
      {status !== 'error' && (
        <img
          className="lightbox-image"
          draggable={false}
          src={photo.src}
          srcSet={variants}
          sizes={variants ? '(min-width: 90rem) 1290px, 92vw' : undefined}
          width={source?.width}
          height={source?.height}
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
  const close = useCallback(() => setActive(null), [])
  /** @type {Step} */
  const step = useCallback(
    (direction) => {
      setActive((i) => (i === null || count < 2 ? i : (i + direction + count) % count))
    },
    [count],
  )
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
      </div>
      <div className="gallery-grid">
        {files.map(({ file, src, alt }, index) => {
          const wide = index === 0 || (count % 2 === 0 && index === count - 1)
          return (
            <figure className={wide ? 'wide' : undefined} key={file}>
              <a
                href={src}
                aria-label={'Enlarge ' + alt}
                aria-haspopup={enabled ? 'dialog' : undefined}
                aria-controls={enabled && current && active === index ? 'gallery-dialog' : undefined}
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
                      ? '(min-width: 100rem) 1472px, 92vw'
                      : '(min-width: 100rem) 712px, (min-width: 48rem) 45vw, 92vw'
                  }
                  fallback={<span>Image unavailable — {alt}</span>}
                />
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
        onNavigate={count > 1 ? step : undefined}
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
            </div>
          </>
        )}
      </Dialog>
    </section>
  )
}
