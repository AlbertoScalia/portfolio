// @ts-check
import { useCallback, useEffect, useRef } from 'react'
import useMotionPref from '../hooks/useMotionPref'

/** @param {{ children: import('react').ReactNode; strength?: number }} props */
export default function Magnetic({ children, strength = 0.16 }) {
  const ref = useRef(/** @type {HTMLSpanElement | null} */ (null))
  const frame = useRef(0)
  const reduce = useMotionPref()
  const reset = useCallback(() => {
    cancelAnimationFrame(frame.current)
    frame.current = 0
    ref.current?.style.removeProperty('transform')
  }, [])

  useEffect(() => {
    if (reduce) reset()
    return () => cancelAnimationFrame(frame.current)
  }, [reduce, reset])

  /** @param {import('react').PointerEvent<HTMLSpanElement>} props */
  function move({ currentTarget, clientX, clientY, pointerType }) {
    if (reduce || pointerType !== 'mouse' || !Number.isFinite(strength)) return
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      if (!ref.current) return
      // Measure the fixed wrapper so the offset never feeds back into the next move.
      const bounds = currentTarget.getBoundingClientRect()
      /** @param {number} v */
      const limit = (v) => Math.min(5, Math.max(-5, v * strength))
      const x = limit(clientX - bounds.left - bounds.width / 2)
      const y = limit(clientY - bounds.top - bounds.height / 2)
      ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
    })
  }

  return (
    <span
      className="inline-flex"
      onPointerMove={move}
      onPointerCancel={reset}
      onPointerLeave={reset}
      onBlur={reset}
    >
      <span ref={ref} className="magnetic">
        {children}
      </span>
    </span>
  )
}
