import { useMemo } from 'react'
import { GeoJSON } from 'react-leaflet'
import { renderToString } from 'react-dom/server'
import L from 'leaflet'
import { ZonePopup } from './ZonePopup'
import type { HundeauslaufzonenFC, HundeauslaufzoneProperties } from '../types/geojson'
import type { Feature, Geometry } from 'geojson'

const DEFAULT_STYLE: L.PathOptions = {
  color: '#2d6a4f',
  weight: 2,
  fillColor: '#52b788',
  fillOpacity: 0.35,
}

const DEFAULT_HOVER_STYLE: L.PathOptions = {
  fillOpacity: 0.55,
  weight: 3,
}

interface ZoneLayerProps {
  data: HundeauslaufzonenFC
  style?: L.PathOptions
  hoverStyle?: L.PathOptions
  paragraf?: '8' | '9'
}

export function ZoneLayer({ data, style, hoverStyle, paragraf }: ZoneLayerProps) {
  const baseStyle = style ?? DEFAULT_STYLE
  const activeHoverStyle = hoverStyle ?? DEFAULT_HOVER_STYLE

  const key = useMemo(
    () => `p${paragraf ?? ''}:` + data.features.map((f) => f.id ?? '').join(','),
    [data, paragraf]
  )

  return (
    <GeoJSON
      key={key}
      data={data}
      style={() => baseStyle}
      onEachFeature={(feature: Feature<Geometry, HundeauslaufzoneProperties>, layer) => {
        layer.bindPopup(
          renderToString(
            <ZonePopup properties={feature.properties} paragraf={paragraf} />
          )
        )
        layer.on({
          mouseover: (e) => {
            ;(e.target as L.Path).setStyle(activeHoverStyle)
          },
          mouseout: (e) => {
            ;(e.target as L.Path).setStyle(baseStyle)
          },
        })
      }}
    />
  )
}
