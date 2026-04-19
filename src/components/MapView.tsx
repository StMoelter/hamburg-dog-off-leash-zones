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

const P8_STYLE: L.PathOptions = {
  color: '#1d4e89',
  weight: 2,
  fillColor: '#4895ef',
  fillOpacity: 0.35,
}

const P8_HOVER_STYLE: L.PathOptions = {
  fillOpacity: 0.55,
  weight: 3,
}

interface MapViewProps {
  p9data: HundeauslaufzonenFC | null
  p8data: HundeauslaufzonenFC | null
  userPosition: LatLngTuple | null
  mapRef: React.MutableRefObject<L.Map | null>
}

export function MapView({ p9data, p8data, userPosition, mapRef }: MapViewProps) {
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
      {p9data && <ZoneLayer data={p9data} paragraf="9" />}
      {p8data && (
        <ZoneLayer
          data={p8data}
          paragraf="8"
          style={P8_STYLE}
          hoverStyle={P8_HOVER_STYLE}
        />
      )}
      {userPosition && <LocationMarker position={userPosition} />}
    </MapContainer>
  )
}
