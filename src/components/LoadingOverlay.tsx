export function LoadingOverlay() {
  return (
    <div className="loading-overlay" role="status" aria-live="polite">
      <div className="loading-overlay__spinner" />
      <p>Hundeauslaufzonen werden geladen&hellip;</p>
    </div>
  )
}
