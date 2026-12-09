import type { Catalog, QuantityMap } from './types'
import catalogJson from './catalog.json'

export const catalog = catalogJson as Catalog

export const DEFAULT_EXPANDED_STEP_ID = 'cameras'

export const SEED_QUANTITIES: QuantityMap = {
  'wyze-cam-v4::white': 1,
  'wyze-cam-pan-v3::white': 2,
  'cam-unlimited': 1,
  'wyze-sense-motion': 2,
  'wyze-sense-hub': 1,
  'wyze-microsd-256': 2,
}

export const SEED_ACTIVE_VARIANTS: Record<string, string> = {
  'wyze-cam-v4': 'white',
  'wyze-cam-pan-v3': 'white',
  'wyze-battery-cam-pro': 'white',
}

export const STORAGE_KEY = 'wyze-security-system-config'