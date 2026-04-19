import { useState, useEffect } from 'react'
import { fetchZones, getCached } from '../lib/api'
import type { HundeauslaufzonenFC } from '../types/geojson'

interface UseHundeauslaufzonenResult {
  data: HundeauslaufzonenFC | null
  loading: boolean
  error: string | null
}

export function useHundeauslaufzonen(paragraf: '8' | '9'): UseHundeauslaufzonenResult {
  const [data, setData] = useState<HundeauslaufzonenFC | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    fetchZones(paragraf)
      .then((fc) => {
        if (!cancelled) setData(fc)
      })
      .catch((err: unknown) => {
        if (cancelled) return
        const cached = getCached(paragraf)
        if (cached) {
          setData(cached)
          setError('Offline \u2013 zeige zwischengespeicherte Daten.')
        } else {
          setError(err instanceof Error ? err.message : 'Unbekannter Fehler')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [paragraf])

  return { data, loading, error }
}
