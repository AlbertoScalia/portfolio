// @ts-check
import { Component, Suspense, useCallback, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import useMotionPref from '../hooks/useMotionPref'

/** @param {number} value */
export const number = (value) => String(value).padStart(2, '0')

/** @param {(direction: -1 | 1) => void} step */
export function useSwipe(step) {
  const start = useRef(/** @type {{ x: number; y: number } | null} */ (null))

  /** @param {import('react').TouchEvent<HTMLElement>} event */
  function onTouchStart(event) {
    const point = event.touches[0]
    start.current =
      point && event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
  }

  function onTouchCancel() {
    start.current = null
  }

  /** @param {import('react').TouchEvent<HTMLElement>} event */
  function onTouchEnd(event) {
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
    const dx = to.clientX - from.x
    const dy = to.clientY - from.y
    if (Math.abs(dx) >= 48 && Math.abs(dx) >= Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1)
  }

  return { onTouchStart, onTouchCancel, onTouchEnd }
}

export function Period() {
  return (
    <span className="hero-period" aria-hidden>
      .
    </span>
  )
}
/** @param {{ id: string; children: import('react').ReactNode }} props */
export function SectionTitle({ id, children }) {
  return (
    <h2 id={id} className="type-display">
      {children}
      <Period />
    </h2>
  )
}

/** @typedef {{ children: import('react').ReactNode }} BoundaryProps */

/** @param {{ retry: () => void }} props */
function ErrorPanel({ retry }) {
  const title = useRef(/** @type {HTMLHeadingElement | null} */ (null))
  useEffect(() => {
    title.current?.focus()
  }, [])
  return (
    <section className="site-container page-shell">
      <h1 className="type-section" tabIndex={-1} ref={title}>
        This page couldn’t be displayed.
      </h1>
      <p>Try again or reload the page.</p>
      <div className="boundary-actions">
        <button className="text-link" type="button" onClick={retry}>
          Try again
        </button>
        <button className="text-link" type="button" onClick={() => window.location.reload()}>
          Reload page
        </button>
      </div>
    </section>
  )
}
/** @extends {Component<BoundaryProps, { failed: boolean }>} */
class CatchRender extends Component {
  /** @override */
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  /** @override */
  render() {
    return this.state.failed ? (
      <ErrorPanel retry={() => this.setState({ failed: false })} />
    ) : (
      this.props.children
    )
  }
}
/** @param {BoundaryProps} props */
export function PageBoundary({ children }) {
  return (
    <CatchRender>
      <Suspense
        fallback={
          <div className="site-container page-shell" role="status">
            Loading page…
          </div>
        }
      >
        {children}
      </Suspense>
    </CatchRender>
  )
}
/**
 * @param {BoundaryProps} props
 */
export function PortfolioMain({ children }) {
  const { pathname } = useLocation()
  return (
    <main id="main" tabIndex={-1} key={pathname}>
      <PageBoundary>{children}</PageBoundary>
    </main>
  )
}

/** @typedef {import('react').HTMLAttributes<HTMLElement> & { as?: 'div' | 'article' | 'section' | 'aside' | 'figure' | 'li' | 'header' | 'h2' | 'h3' | 'p' | 'span'; delay?: number }} RevealProps */

/** @type {Map<Element, (entry: IntersectionObserverEntry) => void>} */
const pending = new Map()
/** @type {IntersectionObserver | undefined} */
let observer

/** @param {Element} node */
function stop(node) {
  if (!pending.delete(node)) return
  observer?.unobserve(node)
  if (pending.size === 0) {
    observer?.disconnect()
    observer = undefined
  }
}

/** @param {RevealProps} props */
export default function Reveal({ as: Tag = 'div', children, className = '', delay = 0, ...rest }) {
  const element = useRef(/** @type {HTMLElement | null} */ (null))
  const attach = useCallback(
    /** @param {HTMLElement | null} node */ (node) => {
      element.current = node
    },
    [],
  )
  const reduce = useMotionPref()
  useEffect(() => {
    const node = element.current
    if (reduce || !node?.animate || !window.IntersectionObserver) return
    let enteredFromBelow = false
    /** @type {Animation | undefined} */
    let animation
    const cancel = () => animation?.cancel()
    observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries) pending.get(entry.target)?.(entry)
    })
    pending.set(node, (entry) => {
      if (
        !entry.isIntersecting &&
        entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? window.innerHeight)
      ) {
        enteredFromBelow = true
        return
      }
      stop(node)
      if (
        !enteredFromBelow ||
        !entry.isIntersecting ||
        document.hidden ||
        node.matches(':focus-within')
      )
        return
      const style = getComputedStyle(node)
      const duration = Number.parseFloat(style.getPropertyValue('--motion-reveal'))
      if (!(duration > 0)) return
      animation = node.animate([{ transform: 'translateY(8px)' }, { transform: 'none' }], {
        duration,
        delay: Number.isFinite(delay) ? Math.min(120, Math.max(0, delay * 1000)) : 0,
        easing: style.getPropertyValue('--site-ease').trim() || 'ease-out',
        fill: 'backwards',
      })
      node.addEventListener('focusin', cancel, { once: true })
      animation.onfinish = () => node.removeEventListener('focusin', cancel)
    })
    observer.observe(node)
    return () => {
      stop(node)
      node.removeEventListener('focusin', cancel)
      cancel()
    }
  }, [Tag, reduce, delay])
  return (
    <Tag ref={attach} className={('reveal ' + className).trim()} {...rest}>
      {children}
    </Tag>
  )
}
