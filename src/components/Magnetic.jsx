// @ts-check
import { useCallback, useEffect, useRef } from 'react'
import useMotionPref from '../hooks/useMotionPref'

/** @param {{ children: import('react').ReactNode; strength?: number }} props */
export default function Magnetic({ children, strength = 0.12 }) {
  const inner = useRef(/** @type {HTMLSpanElement|null} */ (null))
  const frame = useRef(0)
  const point = useRef({ x: 0, y: 0 })
  const reduce = useMotionPref()
  const reset = useCallback(() => {
    if (frame.current) cancelAnimationFrame(frame.current)
    frame.current = 0
    inner.current?.style.removeProperty('transform')
  }, [])

  useEffect(() => {
    if (reduce) return
    window.addEventListener('blur', reset)
    return () => {
      window.removeEventListener('blur', reset)
      reset()
    }
  }, [reduce, reset, strength])

  /** @param {import('react').PointerEvent<HTMLSpanElement>} event */
  function move({ currentTarget, clientX, clientY, pointerType, buttons }) {
    if (reduce || pointerType !== 'mouse' || buttons || !Number.isFinite(strength)) return
    point.current.x = clientX
    point.current.y = clientY
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      const node = inner.current
      if (!node || currentTarget.closest(':disabled')) return
      const { left, top, width, height } = currentTarget.getBoundingClientRect()
      /** @param {number} delta */
      const offset = (delta) => Math.min(3, Math.max(-3, delta * strength))
      const x = offset(point.current.x - left - width / 2)
      const y = offset(point.current.y - top - height / 2)
      node.style.transform = `translate(${x}px, ${y}px)`
    })
  }
  return (
    <span
      className="magnetic-wrap"
      onPointerMove={move}
      onPointerDown={reset}
      onPointerCancel={reset}
      onPointerLeave={reset}
      onFocus={reset}
      onBlur={reset}
    >
      <span ref={inner} className="magnetic">
        {children}
      </span>
    </span>
  )
}
