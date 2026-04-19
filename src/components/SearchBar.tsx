interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <input
        id="zone-search"
        name="zone-search"
        type="search"
        placeholder="Stadtteil oder Anlage suchen…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Hundeauslaufzonen suchen"
      />
      {value && (
        <button
          className="search-bar__clear"
          onClick={() => onChange('')}
          aria-label="Suche löschen"
        >
          &times;
        </button>
      )}
    </div>
  )
}
