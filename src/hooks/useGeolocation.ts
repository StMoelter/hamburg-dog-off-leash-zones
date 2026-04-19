import { useState, useEffect, useCallback, useRef } from 'react'
import type { LatLngTuple } from 'leaflet'

interface UseGeolocationResult {
  position: LatLngTuple | null
  tracking: boolean
  error: string | null
  locate: () => void
  toggleTracking: () => void
}

export function useGeolocation(): UseGeolocationResult {
  const [position, setPosition] = useState<LatLngTuple | null>(null)
  const [tracking, setTracking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const watchIdRef = useRef<number | null>(null)

  const handlePosition = useCallback((pos: GeolocationPosition) => {
    setPosition([pos.coords.latitude, pos.coords.longitude])
    setError(null)
  }, [])

  const handleError = useCallback((err: GeolocationPositionError) => {
    setError(
      err.code === err.PERMISSION_DENIED
        ? 'Standortzugriff verweigert.'
        : 'Standort konnte nicht ermittelt werden.'
    )
  }, [])

  const locate = useCallback(() => {
    navigator.geolocation.getCurrentPosition(handlePosition, handleError, {
      enableHighAccuracy: true,
      timeout: 10000,
    })
  }, [handlePosition, handleError])

  const toggleTracking = useCallback(() => {
    setTracking((prev) => !prev)
  }, [])

  useEffect(() => {
    if (!tracking) {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
        watchIdRef.current = null
      }
      return
    }
    watchIdRef.current = navigator.geolocation.watchPosition(
      handlePosition,
      handleError,
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
    )
    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
        watchIdRef.current = null
      }
    }
  }, [tracking, handlePosition, handleError])

  return { position, tracking, error, locate, toggleTracking }
}
