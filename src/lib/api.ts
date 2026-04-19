import type { HundeauslaufzonenFC } from '../types/geojson'

const API_URL =
  'https://api.hamburg.de/datasets/v1/hundeauslaufzonen_paragraf_9/collections/hundeauslaufzonen_paragraf_9/items?f=json&limit=200'

const CACHE_KEY = 'hundeauslaufzonen_cache'

export async function fetchHundeauslaufzonen(): Promise<HundeauslaufzonenFC> {
  const response = await fetch(API_URL)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`)
  }
  const data: HundeauslaufzonenFC = await response.json()
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    // quota exceeded — ignore
  }
  return data
}

export function getCachedData(): HundeauslaufzonenFC | null {
  const raw = localStorage.getItem(CACHE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as HundeauslaufzonenFC
  } catch {
    return null
  }
}
