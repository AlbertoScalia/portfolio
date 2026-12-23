// @ts-check
import { useEffect, useRef } from 'react'
import useMotionPref from '../hooks/useMotionPref'

/** @param {{ children: import('react').ReactNode; strength?: number }} props */
export default function Magnetic({ children, strength = 0.12 }) {
  const inner = useRef(/** @type {HTMLSpanElement|null} */ (null))
  const frame = useRef(0)
  const reduce = useMotionPref()
  function reset() {
    cancelAnimationFrame(frame.current)
    frame.current = 0
    inner.current?.style.removeProperty('transform')
  }
  useEffect(() => {
    if (reduce) reset()
    return reset
  }, [reduce])

  /** @param {import('react').PointerEvent<HTMLSpanElement>} event */
  function move({ currentTarget, clientX, clientY, pointerType }) {
    if (reduce || pointerType !== 'mouse' || !Number.isFinite(strength)) return
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      if (!inner.current) return
      const { left, top, width, height } = currentTarget.getBoundingClientRect()
      /** @param {number} delta */
      const offset = (delta) => Math.min(3, Math.max(-3, delta * strength))
      const x = offset(clientX - left - width / 2)
      const y = offset(clientY - top - height / 2)
      inner.current.style.transform = `translate(${x}px, ${y}px)`
    })
  }
  return (
    <span
      className="magnetic-wrap"
      onPointerMove={move}
      onPointerCancel={reset}
      onPointerLeave={reset}
      onBlur={reset}
    >
      <span ref={inner} className="magnetic">
        {children}
      </span>
    </span>
  )
}
