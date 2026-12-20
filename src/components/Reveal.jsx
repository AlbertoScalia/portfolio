// @ts-check
import { Component, Suspense, useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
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
/** @param {{ children: import('react').ReactNode; last: { current: string } }} props */
function Loaded({ children, last }) {
  const { hash, pathname } = useLocation()
  const type = useNavigationType()
  useEffect(() => {
    const changed = last.current !== pathname
    last.current = pathname
    const main = document.getElementById('main')
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.focus({ preventScroll: true })
        target.scrollIntoView({ block: 'start' })
        return
      }
    }
    if (!changed || !main) return
    main.focus({ preventScroll: true })
    if (type !== 'POP') window.scrollTo(0, 0)
  }, [pathname, hash, type, last])
  return <>{children}</>
}
/** @param {BoundaryProps} props */
export function PageBoundary({ children }) {
  const { pathname } = useLocation()
  return (
    <CatchRender key={pathname}>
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
// Optional replacement for the existing main landmark, never nest two <main> elements.
/** @param {BoundaryProps} props */
export function PortfolioMain({ children }) {
  const { pathname } = useLocation()
  const last = useRef(pathname)
  return (
    <main id="main" tabIndex={-1}>
      <PageBoundary>
        <Loaded last={last}>{children}</Loaded>
      </PageBoundary>
    </main>
  )
}

/** @typedef {import('react').HTMLAttributes<HTMLElement> & { as?: 'div' | 'article' | 'section' | 'aside' | 'figure' | 'li' | 'header' | 'h2' | 'h3' | 'p' | 'span'; delay?: number }} RevealProps */

/** @typedef {(entry: IntersectionObserverEntry) => void} Receiver */

/** @type {Map<Element, Receiver>} */
const pending = new Map()
/** @type {IntersectionObserver | undefined} */
let observer

/**
 * @param {HTMLElement} node
 * @param {() => void} show
 */
function observe(node, show) {
  if (!observer)
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) pending.get(entry.target)?.(entry)
    })
  let first = true
  function stop() {
    if (pending.get(node) !== receive) return
    pending.delete(node)
    observer?.unobserve(node)
    if (!pending.size) {
      observer?.disconnect()
      observer = undefined
    }
  }
  /** @param {IntersectionObserverEntry} entry */
  function receive(entry) {
    const bottom = entry.rootBounds?.bottom ?? window.innerHeight
    if (first && entry.boundingClientRect.top < bottom) {
      stop()
      return
    }
    first = false
    if (!entry.isIntersecting) return
    stop()
    if (!document.hidden && !node.matches(':focus-within')) show()
  }
  pending.set(node, receive)
  observer.observe(node)
  return stop
}
/** @param {RevealProps} props */
export default function Reveal({ as: Tag = 'div', children, className = '', delay = 0, ...rest }) {
  const ref = useRef(/** @type {HTMLElement | null} */ (null))
  const reduce = useMotionPref()
  useEffect(() => {
    const node = ref.current
    if (reduce || !window.IntersectionObserver || !node?.animate) return
    /** @type {Animation | undefined} */
    let animation
    const cancel = () => animation?.cancel()
    const stop = observe(node, () => {
      const style = getComputedStyle(node)
      const duration = Number.parseFloat(style.getPropertyValue('--motion-reveal'))
      if (!(duration > 0)) return
      animation = node.animate([{ transform: 'translateY(14px)' }, { transform: 'none' }], {
        duration,
        delay: Number.isFinite(delay) ? Math.max(0, Math.min(delay * 1000, 120)) : 0,
        easing: style.getPropertyValue('--site-ease').trim() || 'ease-out',
        fill: 'backwards',
      })
      node.addEventListener('focusin', cancel, { once: true })
      animation.onfinish = () => node.removeEventListener('focusin', cancel)
    })
    return () => {
      stop()
      node.removeEventListener('focusin', cancel)
      cancel()
    }
  }, [Tag, reduce, delay])
  return (
    <Tag
      ref={
        /** @param {HTMLElement | null} node */
        (node) => {
          ref.current = node
        }
      }
      className={('reveal ' + className).trim()}
      {...rest}
    >
      {children}
    </Tag>
  )
}
