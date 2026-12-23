import { useSyncExternalStore } from 'react'

const key = 'reduce-motion'
const listeners = new Set()
const client = typeof window !== 'undefined'
const media = client ? window.matchMedia?.('(prefers-reduced-motion: reduce)') : null
let off = false

function update() {
  if (client) document.documentElement.classList.toggle('no-motion', off)
  listeners.forEach((listener) => listener())
}
function sync(event) {
  if (event.key !== key && event.key !== null) return
  off = event.newValue === '1'
  update()
}
if (client) {
  try {
    off = window.localStorage.getItem(key) === '1'
  } catch {
    off = false
  }
  update()
}

function subscribe(listener) {
  if (!listeners.size) {
    media?.addEventListener('change', update)
    window.addEventListener('storage', sync)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      media?.removeEventListener('change', update)
      window.removeEventListener('storage', sync)
    }
  }
}

export function setMotionOff(value) {
  off = Boolean(value)
  if (client) {
    try {
      if (off) window.localStorage.setItem(key, '1')
      else window.localStorage.removeItem(key)
    } catch {
      // The preference remains active in this tab when storage is disabled.
    }
  }
  update()
}
export function useMotionOff() {
  return useSyncExternalStore(
    subscribe,
    () => off,
    () => false,
  )
}
export default function useMotionPref() {
  return useSyncExternalStore(
    subscribe,
    () => off || Boolean(media?.matches),
    () => true,
  )
}
