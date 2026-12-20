// @ts-check
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const element = useRef(/** @type {HTMLSpanElement | null} */ (null))

  useEffect(() => {
    const current = element.current
    if (!current) return
    const node = current
    let frame = 0
    let x = 0
    let y = 0
    let size = 0

    function hide() {
      cancelAnimationFrame(frame)
      frame = 0
      node.hidden = true
    }

    function paint() {
      frame = 0
      if (node.hidden) {
        node.hidden = false
        size = node.offsetWidth
      }
      const left = x + size + 22 > window.innerWidth ? x - size - 16 : x + 16
      const top = y + size + 22 > window.innerHeight ? y - size - 16 : y + 16
      node.style.transform = `translate3d(${Math.max(4, left)}px, ${Math.max(4, top)}px, 0)`
    }

    /** @param {PointerEvent} event */
    function move(event) {
      const label =
        event.pointerType === 'mouse' &&
        !event.buttons &&
        event.target instanceof Element &&
        event.target.closest('[data-cursor]')?.getAttribute('data-cursor')
      if (!label) {
        if (frame || !node.hidden) hide()
        return
      }
      if (node.textContent !== label) node.textContent = label
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(paint)
    }

    const root = document.documentElement
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', hide, { passive: true })
    window.addEventListener('blur', hide)
    document.addEventListener('visibilitychange', hide)
    window.addEventListener('scroll', hide, { passive: true, capture: true })
    window.addEventListener('resize', hide)
    root.addEventListener('pointerleave', hide)
    return () => {
      hide()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', hide)
      window.removeEventListener('blur', hide)
      document.removeEventListener('visibilitychange', hide)
      window.removeEventListener('scroll', hide, true)
      window.removeEventListener('resize', hide)
      root.removeEventListener('pointerleave', hide)
    }
  }, [])

  return <span ref={element} hidden aria-hidden className="cursor-ring" />
}
