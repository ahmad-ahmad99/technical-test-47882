import { create } from 'zustand'
import {
  DEFAULT_EXPANDED_STEP_ID,
  SEED_ACTIVE_VARIANTS,
  SEED_QUANTITIES,
} from '@/data/seed'
import type { QuantityMap } from '@/data/types'
import { findProduct, getAllProducts } from '@/utils/catalog'
import { makeLineItemKey } from '@/utils/lineItemKey'
import { readSavedBuilderConfig, writeSavedBuilderConfig } from './savedBuilderConfig'

interface BuilderState {
  quantities: QuantityMap
  activeVariants: Record<string, string>
  expandedStepId: string
  lastSavedAt: string | null
  applySavedConfiguration: () => void
  setExpandedStepId: (stepId: string) => void
  setActiveVariant: (productId: string, variantId: string) => void
  setQuantity: (productId: string, quantity: number, variantId?: string) => void
  adjustQuantity: (productId: string, delta: number, variantId?: string) => void
  selectPlan: (productId: string) => void
  saveForLater: () => void
  resetToSeed: () => void
}

const clampQty = (value: number) => Math.max(0, Math.min(99, value))

export const useBuilderStore = create<BuilderState>()((set, get) => ({
  quantities: { ...SEED_QUANTITIES },
  activeVariants: { ...SEED_ACTIVE_VARIANTS },
  expandedStepId: DEFAULT_EXPANDED_STEP_ID,
  lastSavedAt: null,
  applySavedConfiguration: () => {
    const saved = readSavedBuilderConfig()
    if (!saved) return
    set({
      quantities: { ...saved.quantities },
      activeVariants: { ...saved.activeVariants },
      expandedStepId: saved.expandedStepId,
      lastSavedAt: saved.lastSavedAt,
    })
  },
  setExpandedStepId: (stepId) => set({ expandedStepId: stepId }),
  setActiveVariant: (productId, variantId) =>
    set((state) => ({
      activeVariants: { ...state.activeVariants, [productId]: variantId },
    })),
  setQuantity: (productId, quantity, variantId) => {
    const product = findProduct(productId)
    const resolvedVariant =
      variantId ??
      get().activeVariants[productId] ??
      product?.defaultVariantId ??
      product?.variants?.[0]?.id
    const key = makeLineItemKey(productId, resolvedVariant)
    const next = clampQty(quantity)
    set((state) => ({
      quantities: { ...state.quantities, [key]: next },
    }))
  },
  adjustQuantity: (productId, delta, variantId) => {
    const product = findProduct(productId)
    const resolvedVariant =
      variantId ??
      get().activeVariants[productId] ??
      product?.defaultVariantId ??
      product?.variants?.[0]?.id
    const key = makeLineItemKey(productId, resolvedVariant)
    const current = get().quantities[key] ?? 0
    get().setQuantity(productId, current + delta, resolvedVariant)
  },
  selectPlan: (productId) => {
    const planProducts = getAllProducts().filter((product) => product.reviewCategory === 'plan')
    if (!planProducts.some((product) => product.id === productId)) return

    set((state) => {
      const quantities = { ...state.quantities }
      for (const plan of planProducts) {
        quantities[makeLineItemKey(plan.id)] = plan.id === productId ? 1 : 0
      }
      return { quantities }
    })
  },
  saveForLater: () => {
    const state = get()
    const lastSavedAt = new Date().toISOString()
    writeSavedBuilderConfig({
      quantities: state.quantities,
      activeVariants: state.activeVariants,
      expandedStepId: state.expandedStepId,
      lastSavedAt,
    })
    set({ lastSavedAt })
  },
  resetToSeed: () =>
    set({
      quantities: { ...SEED_QUANTITIES },
      activeVariants: { ...SEED_ACTIVE_VARIANTS },
      expandedStepId: DEFAULT_EXPANDED_STEP_ID,
      lastSavedAt: null,
    }),
}))