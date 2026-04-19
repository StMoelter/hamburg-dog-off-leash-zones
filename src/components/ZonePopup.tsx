import { formatArea } from '../lib/format'
import type { HundeauslaufzoneProperties } from '../types/geojson'

interface ZonePopupProps {
  properties: HundeauslaufzoneProperties
}

export function ZonePopup({ properties }: ZonePopupProps) {
  const { gesamtanlage, stadtteil, belegenheit, flaeche_in_qm } = properties
  return (
    <div className="zone-popup">
      <strong className="zone-popup__name">{gesamtanlage || 'Unbekannte Anlage'}</strong>
      <dl className="zone-popup__details">
        {stadtteil && <><dt>Stadtteil</dt><dd>{stadtteil}</dd></>}
        {belegenheit && <><dt>Belegenheit</dt><dd>{belegenheit}</dd></>}
        {flaeche_in_qm && <><dt>Fläche</dt><dd>{formatArea(flaeche_in_qm)}</dd></>}
      </dl>
    </div>
  )
}
