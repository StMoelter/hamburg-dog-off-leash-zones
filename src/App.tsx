import { useState, useMemo, useRef, useCallback } from 'react'
import L from 'leaflet'
import { MapView } from './components/MapView'
import { SearchBar } from './components/SearchBar'
import { MapControls } from './components/MapControls'
import { LayerToggle } from './components/LayerToggle'
import { LoadingOverlay } from './components/LoadingOverlay'
import { ErrorBanner } from './components/ErrorBanner'
import { useHundeauslaufzonen } from './hooks/useHundeauslaufzonen'
import { useGeolocation } from './hooks/useGeolocation'
import type { HundeauslaufzonenFC } from './types/geojson'
import type { LayerMode } from './components/LayerToggle'
import './App.css'

function filterZones(
  data: HundeauslaufzonenFC | null,
  filterText: string
): HundeauslaufzonenFC | null {
  if (!data) return null
  if (!filterText.trim()) return data
  const lower = filterText.toLowerCase()
  return {
    ...data,
    features: data.features.filter(
      (f) =>
        (f.properties.stadtteil ?? '').toLowerCase().includes(lower) ||
        (f.properties.gesamtanlage ?? '').toLowerCase().includes(lower)
    ),
  }
}

export default function App() {
  const p9 = useHundeauslaufzonen('9')
  const p8 = useHundeauslaufzonen('8')
  const {
    position,
    tracking,
    error: geoError,
    locate,
    toggleTracking,
  } = useGeolocation()
  const [filterText, setFilterText] = useState('')
  const [layerMode, setLayerMode] = useState<LayerMode>('both')
  const [dismissedError, setDismissedError] = useState(false)
  const mapRef = useRef<L.Map | null>(null)

  const filteredP9 = useMemo(() => filterZones(p9.data, filterText), [p9.data, filterText])
  const filteredP8 = useMemo(() => filterZones(p8.data, filterText), [p8.data, filterText])

  const activeP9 = layerMode !== 'p8' ? filteredP9 : null
  const activeP8 = layerMode !== 'p9' ? filteredP8 : null

  const handleLocate = useCallback(() => {
    locate()
    if (position && mapRef.current) {
      mapRef.current.flyTo(position, 15)
    }
  }, [locate, position])

  const handleFitAll = useCallback(() => {
    if (!mapRef.current) return
    const combined = [activeP9, activeP8].filter(Boolean) as HundeauslaufzonenFC[]
    if (combined.length === 0) return
    const allFeatures = combined.flatMap((fc) => fc.features)
    if (allFeatures.length === 0) return
    const merged: HundeauslaufzonenFC = { type: 'FeatureCollection', features: allFeatures }
    const bounds = L.geoJSON(merged).getBounds()
    if (bounds.isValid()) {
      mapRef.current.fitBounds(bounds, { padding: [20, 20] })
    }
  }, [activeP9, activeP8])

  const loading = p9.loading || p8.loading
  const dataError = [p9.error, p8.error].filter(Boolean).join(' ')
  const visibleError = dismissedError ? null : (dataError || geoError || null)

  return (
    <div className="app">
      {loading && <LoadingOverlay />}
      {visibleError && (
        <ErrorBanner
          message={visibleError}
          onDismiss={() => setDismissedError(true)}
        />
      )}
      <SearchBar value={filterText} onChange={setFilterText} />
      <LayerToggle mode={layerMode} onChange={setLayerMode} />
      <MapView
        p9data={activeP9}
        p8data={activeP8}
        userPosition={position}
        mapRef={mapRef}
      />
      <MapControls
        onLocate={handleLocate}
        onFitAll={handleFitAll}
        tracking={tracking}
        onToggleTracking={toggleTracking}
      />
    </div>
  )
}
