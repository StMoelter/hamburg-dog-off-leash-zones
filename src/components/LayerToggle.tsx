export type LayerMode = 'p8' | 'p9' | 'both'

interface LayerToggleProps {
  mode: LayerMode
  onChange: (mode: LayerMode) => void
}

export function LayerToggle({ mode, onChange }: LayerToggleProps) {
  return (
    <div className="layer-toggle" role="group" aria-label="Zonentyp auswählen">
      <button
        className={mode === 'p8' ? 'layer-toggle__btn layer-toggle__p8--active' : 'layer-toggle__btn'}
        onClick={() => onChange('p8')}
        aria-pressed={mode === 'p8'}
      >
        §8
      </button>
      <button
        className={mode === 'both' ? 'layer-toggle__btn layer-toggle__both--active' : 'layer-toggle__btn'}
        onClick={() => onChange('both')}
        aria-pressed={mode === 'both'}
      >
        Beide
      </button>
      <button
        className={mode === 'p9' ? 'layer-toggle__btn layer-toggle__p9--active' : 'layer-toggle__btn'}
        onClick={() => onChange('p9')}
        aria-pressed={mode === 'p9'}
      >
        §9
      </button>
    </div>
  )
}
