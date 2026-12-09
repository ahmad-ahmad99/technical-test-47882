import type { Catalog, QuantityMap } from './types'
import catalogJson from './catalog.json'

export const catalog = catalogJson as Catalog

export const DEFAULT_EXPANDED_STEP_ID = 'cameras'

/** Initial cart when there is no saved `localStorage` config (empty on first visit). */
export const SEED_QUANTITIES: QuantityMap = {}

export const SEED_ACTIVE_VARIANTS: Record<string, string> = {
  'wyze-cam-v4': 'white',
  'wyze-cam-pan-v3': 'white',
  'wyze-battery-cam-pro': 'white',
}

export const STORAGE_KEY = 'wyze-security-system-config'