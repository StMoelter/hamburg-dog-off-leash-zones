import { useState, useMemo, useRef, useCallback } from 'react'
import L from 'leaflet'
import { MapView } from './components/MapView'
import { SearchBar } from './components/SearchBar'
import { MapControls } from './components/MapControls'
import { LoadingOverlay } from './components/LoadingOverlay'
import { ErrorBanner } from './components/ErrorBanner'
import { useHundeauslaufzonen } from './hooks/useHundeauslaufzonen'
import { useGeolocation } from './hooks/useGeolocation'
import type { HundeauslaufzonenFC } from './types/geojson'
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
  const { data, loading, error: dataError } = useHundeauslaufzonen()
  const {
    position,
    tracking,
    error: geoError,
    locate,
    toggleTracking,
  } = useGeolocation()
  const [filterText, setFilterText] = useState('')
  const [dismissedError, setDismissedError] = useState(false)
  const mapRef = useRef<L.Map | null>(null)

  const filteredData = useMemo(
    () => filterZones(data, filterText),
    [data, filterText]
  )

  const handleLocate = useCallback(() => {
    locate()
    if (position && mapRef.current) {
      mapRef.current.flyTo(position, 15)
    }
  }, [locate, position])

  const handleFitAll = useCallback(() => {
    if (!filteredData || !mapRef.current) return
    const bounds = L.geoJSON(filteredData).getBounds()
    if (bounds.isValid()) {
      mapRef.current.fitBounds(bounds, { padding: [20, 20] })
    }
  }, [filteredData])

  const visibleError = dismissedError ? null : (dataError ?? geoError)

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
      <MapView
        data={filteredData}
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
