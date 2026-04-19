import { MapContainer, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { ZoneLayer } from './ZoneLayer'
import { LocationMarker } from './LocationMarker'
import { MapController } from './MapController'
import type { HundeauslaufzonenFC } from '../types/geojson'
import type { LatLngTuple } from 'leaflet'

const HAMBURG_CENTER: LatLngTuple = [53.5511, 9.9937]
const DEFAULT_ZOOM = 11

interface MapViewProps {
  data: HundeauslaufzonenFC | null
  userPosition: LatLngTuple | null
  mapRef: React.MutableRefObject<L.Map | null>
}

export function MapView({ data, userPosition, mapRef }: MapViewProps) {
  return (
    <MapContainer
      center={HAMBURG_CENTER}
      zoom={DEFAULT_ZOOM}
      style={{ height: '100%', width: '100%' }}
      zoomControl={false}
    >
      <MapController mapRef={mapRef} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {data && <ZoneLayer data={data} />}
      {userPosition && <LocationMarker position={userPosition} />}
    </MapContainer>
  )
}
