// @ts-check
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const ref = useRef(/** @type {HTMLSpanElement|null} */ (null))
  useEffect(() => {
    const node = ref.current
    if (!node || !window.matchMedia) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const controller = new AbortController()
    const options = { signal: controller.signal, passive: true }
    let frame = 0
    let size = 0

    function hide() {
      cancelAnimationFrame(frame)
      if (node) node.hidden = true
    }
    /** @param {PointerEvent} event */
    function move(event) {
      if (!node || event.buttons || event.pointerType !== 'mouse') return hide()
      const target = event.target instanceof Element && event.target.closest('[data-cursor]')
      const text = target && target.getAttribute('data-cursor')
      if (!text) return hide()
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (node.textContent !== text) node.textContent = text
        if (node.hidden) {
          node.hidden = false
          size = node.offsetWidth
        }
        const { clientX: x, clientY: y } = event
        const left = x + size + 20 > innerWidth ? x - size - 14 : x + 14
        const top = y + size + 20 > innerHeight ? y - size - 14 : y + 14
        node.style.transform = `translate3d(${Math.max(left, 4)}px,${Math.max(top, 4)}px,0)`
      })
    }
    function sync() {
      hide()
      if (fine.matches) window.addEventListener('pointermove', move, options)
      else window.removeEventListener('pointermove', move)
    }
    sync()
    fine.addEventListener('change', sync, options)
    document.documentElement.addEventListener('pointerleave', hide, options)
    document.addEventListener('visibilitychange', hide, options)
    window.addEventListener('scroll', hide, { ...options, capture: true })
    for (const type of ['pointerdown', 'blur', 'resize'])
      window.addEventListener(type, hide, options)
    return () => {
      controller.abort()
      hide()
    }
  }, [])
  return <span className="cursor-ring" hidden aria-hidden ref={ref} />
}
