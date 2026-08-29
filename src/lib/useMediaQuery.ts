import { useCallback, useSyncExternalStore } from 'react'

/**
 * Reads a media query without an effect, so there is no first-paint flash and
 * no cascading render. Used where two layouts must not both exist in the DOM —
 * duplicated form controls would mean duplicated ids.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
