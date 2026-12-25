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
    let x = 0
    let y = 0
    let label = ''

    const hide = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      if (!node.hidden) node.hidden = true
    }
    const paint = () => {
      frame = 0
      if (node.textContent !== label) node.textContent = label
      if (node.hidden) {
        node.hidden = false
        size = node.offsetWidth
      }
      const left = x + size + 20 > window.innerWidth ? x - size - 14 : x + 14
      const top = y + size + 20 > window.innerHeight ? y - size - 14 : y + 14
      node.style.transform = `translate3d(${Math.max(left, 4)}px,${Math.max(top, 4)}px,0)`
    }
    /** @param {PointerEvent} event */
    function move(event) {
      if (event.buttons || event.pointerType !== 'mouse') return hide()
      const target = event.target instanceof Element && event.target.closest('[data-cursor]')
      const text = target && target.getAttribute('data-cursor')
      if (!text) return hide()
      x = event.clientX
      y = event.clientY
      label = text
      if (!frame) frame = requestAnimationFrame(paint)
    }
    function sync() {
      hide()
      if (fine.matches) window.addEventListener('pointermove', move, options)
      else window.removeEventListener('pointermove', move)
    }
    sync()
    fine.addEventListener?.('change', sync, options)
    document.documentElement.addEventListener('pointerleave', hide, options)
    document.addEventListener('visibilitychange', hide, options)
    window.addEventListener('scroll', hide, { ...options, capture: true })
    for (const type of ['pointerdown', 'pointercancel', 'keydown', 'blur', 'resize'])
      window.addEventListener(type, hide, options)
    return () => {
      controller.abort()
      hide()
    }
  }, [])
  return <span className="cursor-ring" hidden aria-hidden ref={ref} />
}
