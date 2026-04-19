import type { FeatureCollection, Feature, MultiPolygon } from 'geojson'

export interface HundeauslaufzoneProperties {
  belegenheit: string
  gesamtanlage: string
  stadtteil: string
  ortsteilnummer: number
  flaeche_in_qm: string
}

export type HundeauslaufzonenFC = FeatureCollection<
  MultiPolygon,
  HundeauslaufzoneProperties
>

export type HundeauslaufzoneFeature = Feature<
  MultiPolygon,
  HundeauslaufzoneProperties
>
