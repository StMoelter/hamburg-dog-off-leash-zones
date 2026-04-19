interface MapControlsProps {
  onLocate: () => void
  onFitAll: () => void
  tracking: boolean
  onToggleTracking: () => void
}

export function MapControls({
  onLocate,
  onFitAll,
  tracking,
  onToggleTracking,
}: MapControlsProps) {
  return (
    <div className="map-controls">
      <button onClick={onLocate} aria-label="Mein Standort">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="6" />
          <line x1="12" y1="18" x2="12" y2="22" />
          <line x1="2" y1="12" x2="6" y2="12" />
          <line x1="18" y1="12" x2="22" y2="12" />
        </svg>
        <span>Standort</span>
      </button>
      <button
        onClick={onToggleTracking}
        className={tracking ? 'map-controls__btn--active' : ''}
        aria-label={tracking ? 'Standortverfolgung beenden' : 'Standort verfolgen'}
        aria-pressed={tracking}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="3 11 22 2 13 21 11 13 3 11" />
        </svg>
        <span>{tracking ? 'Tracking aus' : 'Tracking an'}</span>
      </button>
      <button onClick={onFitAll} aria-label="Auf alle Zonen zoomen">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 3 21 3 21 9" />
          <polyline points="9 21 3 21 3 15" />
          <line x1="21" y1="3" x2="14" y2="10" />
          <line x1="3" y1="21" x2="10" y2="14" />
        </svg>
        <span>Alle Zonen</span>
      </button>
    </div>
  )
}
