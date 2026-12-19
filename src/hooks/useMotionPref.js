import { useSyncExternalStore } from 'react'
const KEY = 'reduce-motion'
const listeners = new Set()
const query =
  typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
let preference = false
try {
  preference = window.localStorage.getItem(KEY) === '1'
} catch {}
function notify() {
  document.documentElement.classList.toggle('no-motion', preference)
  for (const callback of listeners) callback()
}
function onStorage(e) {
  if (e.key === KEY || e.key === null) {
    preference = e.newValue === '1'
    notify()
  }
}
function subscribe(fn) {
  if (!listeners.size) {
    query?.addEventListener('change', notify)
    window.addEventListener('storage', onStorage)
  }
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
    if (!listeners.size) {
      query?.removeEventListener('change', notify)
      window.removeEventListener('storage', onStorage)
    }
  }
}
if (query) notify()
export function setMotionOff(value) {
  preference = Boolean(value)
  try {
    if (preference) localStorage.setItem(KEY, '1')
    else localStorage.removeItem(KEY)
  } catch {}
  notify()
}
const server = () => true
export function useMotionOff() {
  return useSyncExternalStore(
    subscribe,
    () => preference,
    () => false,
  )
}
export default function useMotionPref() {
  return useSyncExternalStore(subscribe, () => preference || !!query?.matches, server)
}
