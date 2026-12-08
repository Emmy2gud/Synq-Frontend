import { useCallback, useEffect, useState } from 'react'
import type { Route } from '@/lib/types'

const ROUTES: Route[] = [
  'landing',
  'dashboard',
  'recent',
  'create',
  'join',
  'ended',
  'studio',
  'files',
  'messages',
  'settings',
]

function readRoute(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (!hash) return 'landing'
  return (ROUTES.find((route) => route === hash) ?? 'landing') as Route
}

/**
 * Minimal hash router: keeps every screen linkable and keeps browser back/forward working.
 */
export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => readRoute())

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((next: Route) => {
    if (readRoute() === next) {
      window.scrollTo({ top: 0 })
      return
    }
    window.location.hash = `#/${next}`
  }, [])

  return { route, navigate }
}
