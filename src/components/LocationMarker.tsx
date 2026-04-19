import { Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import type { LatLngTuple } from 'leaflet'

const locationIcon = L.divIcon({
  className: 'location-marker',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
})

interface LocationMarkerProps {
  position: LatLngTuple
}

export function LocationMarker({ position }: LocationMarkerProps) {
  return (
    <Marker position={position} icon={locationIcon}>
      <Popup>Mein Standort</Popup>
    </Marker>
  )
}
