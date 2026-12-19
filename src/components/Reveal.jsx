import { useEffect, useRef } from 'react'
import useMotionPref from '../hooks/useMotionPref'

const pending = new WeakMap()
let observer

function observe(element, reveal) {
  // One observer for the whole page. Its first report replaces a forced layout per card.
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) pending.get(entry.target)?.(entry)
    })
  }
  function stop() {
    pending.delete(element)
    observer.unobserve(element)
  }
  let initial = true
  pending.set(element, (entry) => {
    const bottom = entry.rootBounds?.bottom ?? window.innerHeight
    if (initial && entry.boundingClientRect.top < bottom) {
      stop()
      return
    }
    initial = false
    if (!entry.isIntersecting) return
    stop()
    if (!document.hidden && !element.matches(':focus-within')) reveal()
  })
  observer.observe(element)
  return stop
}

export default function Reveal({ as: Tag = 'div', children, className = '', delay = 0, ...rest }) {
  const ref = useRef(null)
  const reduce = useMotionPref()

  useEffect(() => {
    const element = ref.current
    if (reduce || !window.IntersectionObserver || !element?.animate) return

    let animation
    const cancel = () => animation?.cancel()
    const stop = observe(element, () => {
      animation = element.animate(
        [
          { transform: 'translateY(14px)', opacity: 0.8 },
          { transform: 'none', opacity: 1 },
        ],
        {
          easing: 'cubic-bezier(.16,1,.3,1)',
          duration: 460,
          delay: Math.max(0, Math.min(delay * 1000, 120)),
          fill: 'backwards',
        },
      )
      element.addEventListener('focusin', cancel, { once: true })
      animation.onfinish = () => element.removeEventListener('focusin', cancel)
    })
    return () => {
      stop()
      element.removeEventListener('focusin', cancel)
      cancel()
    }
  }, [Tag, reduce, delay])

  return (
    <Tag ref={ref} className={('reveal ' + className).trim()} {...rest}>
      {children}
    </Tag>
  )
}
