interface ErrorBannerProps {
  message: string
  onDismiss?: () => void
}

export function ErrorBanner({ message, onDismiss }: ErrorBannerProps) {
  return (
    <div className="error-banner" role="alert">
      <p>{message}</p>
      {onDismiss && (
        <button onClick={onDismiss} aria-label="Meldung schlie\u00DFen">
          \u00D7
        </button>
      )}
    </div>
  )
}
