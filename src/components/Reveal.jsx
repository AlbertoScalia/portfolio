// @ts-check
import { Component, Suspense, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import useMotionPref from '../hooks/useMotionPref'

/** @param {number} value */
export const number = (value) => String(value).padStart(2, '0')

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

/** @type {Map<Element, () => void>} */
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
  const reduce = useMotionPref()
  useEffect(() => {
    const node = element.current
    if (reduce || !node?.animate || !window.IntersectionObserver) return
    // Keep the first screen static and all content readable before hydration.
    if (node.getBoundingClientRect().top < window.innerHeight) return
    /** @type {Animation | undefined} */
    let animation
    const cancel = () => animation?.cancel()
    observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const play = pending.get(entry.target)
        stop(entry.target)
        play?.()
      }
    })
    pending.set(node, () => {
      if (document.hidden || node.matches(':focus-within')) return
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
    <Tag
      ref={
        /** @param {HTMLElement | null} node */ (node) => {
          element.current = node
        }
      }
      className={('reveal ' + className).trim()}
      {...rest}
    >
      {children}
    </Tag>
  )
}
