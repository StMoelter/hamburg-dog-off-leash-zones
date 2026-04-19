import { useMemo } from 'react'
import { GeoJSON } from 'react-leaflet'
import { renderToString } from 'react-dom/server'
import L from 'leaflet'
import { ZonePopup } from './ZonePopup'
import type { HundeauslaufzonenFC, HundeauslaufzoneProperties } from '../types/geojson'
import type { Feature, Geometry } from 'geojson'

const ZONE_STYLE: L.PathOptions = {
  color: '#2d6a4f',
  weight: 2,
  fillColor: '#52b788',
  fillOpacity: 0.35,
}

const ZONE_HOVER_STYLE: L.PathOptions = {
  fillOpacity: 0.55,
  weight: 3,
}

interface ZoneLayerProps {
  data: HundeauslaufzonenFC
}

export function ZoneLayer({ data }: ZoneLayerProps) {
  const key = useMemo(
    () => data.features.map((f) => f.id ?? '').join(','),
    [data]
  )

  return (
    <GeoJSON
      key={key}
      data={data}
      style={() => ZONE_STYLE}
      onEachFeature={(feature: Feature<Geometry, HundeauslaufzoneProperties>, layer) => {
        layer.bindPopup(
          renderToString(
            <ZonePopup properties={feature.properties} />
          )
        )
        layer.on({
          mouseover: (e) => {
            ;(e.target as L.Path).setStyle(ZONE_HOVER_STYLE)
          },
          mouseout: (e) => {
            ;(e.target as L.Path).setStyle(ZONE_STYLE)
          },
        })
      }}
    />
  )
}
