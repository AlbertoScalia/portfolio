import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}
const client = () => true
const server = () => false

// Hydration matches the server. Later client-side navigations are already interactive.
export function useReady() {
  return useSyncExternalStore(subscribe, client, server)
}
