import type { HundeauslaufzonenFC } from '../types/geojson'

const BASE = 'https://api.hamburg.de/datasets/v1'

const CONFIG = {
  '8': {
    url: `${BASE}/hundeauslaufzonen_paragraf_8/collections/hundeauslaufzonen_paragraf_8/items?f=json&limit=200`,
    cacheKey: 'hundeauslaufzonen_p8_cache',
  },
  '9': {
    url: `${BASE}/hundeauslaufzonen_paragraf_9/collections/hundeauslaufzonen_paragraf_9/items?f=json&limit=200`,
    cacheKey: 'hundeauslaufzonen_p9_cache',
  },
} as const

export async function fetchZones(paragraf: '8' | '9'): Promise<HundeauslaufzonenFC> {
  const { url, cacheKey } = CONFIG[paragraf]
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`)
  }
  const data: HundeauslaufzonenFC = await response.json()
  try {
    localStorage.setItem(cacheKey, JSON.stringify(data))
  } catch {
    // quota exceeded — ignore
  }
  return data
}

export function getCached(paragraf: '8' | '9'): HundeauslaufzonenFC | null {
  const { cacheKey } = CONFIG[paragraf]
  const raw = localStorage.getItem(cacheKey)
  if (!raw) return null
  try {
    return JSON.parse(raw) as HundeauslaufzonenFC
  } catch {
    return null
  }
}
