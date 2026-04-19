import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import type L from 'leaflet'

interface MapControllerProps {
  mapRef: React.MutableRefObject<L.Map | null>
}

export function MapController({ mapRef }: MapControllerProps) {
  const map = useMap()
  useEffect(() => {
    mapRef.current = map
  }, [map, mapRef])
  return null
}
