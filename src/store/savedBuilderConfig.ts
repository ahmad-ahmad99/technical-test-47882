import { DEFAULT_EXPANDED_STEP_ID, SEED_ACTIVE_VARIANTS, STORAGE_KEY } from '@/data/seed'
import type { QuantityMap } from '@/data/types'

export interface SavedBuilderConfig {
  quantities: QuantityMap
  activeVariants: Record<string, string>
  expandedStepId: string
  lastSavedAt: string
}

export function readSavedBuilderConfig(): SavedBuilderConfig | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as unknown
    const snapshot =
      typeof parsed === 'object' && parsed !== null && 'state' in parsed
        ? (parsed as { state?: Partial<SavedBuilderConfig> }).state
        : (parsed as Partial<SavedBuilderConfig>)

    if (!snapshot?.lastSavedAt) return null

    return {
      quantities: snapshot.quantities ?? {},
      activeVariants: snapshot.activeVariants ?? { ...SEED_ACTIVE_VARIANTS },
      expandedStepId: snapshot.expandedStepId ?? DEFAULT_EXPANDED_STEP_ID,
      lastSavedAt: snapshot.lastSavedAt,
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    console.warn(`Cleared invalid saved configuration (${STORAGE_KEY})`)
    return null
  }
}

export function writeSavedBuilderConfig(config: SavedBuilderConfig): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
}