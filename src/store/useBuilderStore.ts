import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import {
  DEFAULT_EXPANDED_STEP_ID,
  SEED_ACTIVE_VARIANTS,
  SEED_QUANTITIES,
  STORAGE_KEY,
} from '@/data/seed'
import type { QuantityMap } from '@/data/types'
import { findProduct, getAllProducts } from '@/utils/catalog'
import { makeLineItemKey } from '@/utils/lineItemKey'

interface BuilderState {
  quantities: QuantityMap
  activeVariants: Record<string, string>
  expandedStepId: string
  lastSavedAt: string | null
  hasHydrated: boolean
  setHydrated: (value: boolean) => void
  setExpandedStepId: (stepId: string) => void
  setActiveVariant: (productId: string, variantId: string) => void
  setQuantity: (productId: string, quantity: number, variantId?: string) => void
  adjustQuantity: (productId: string, delta: number, variantId?: string) => void
  selectPlan: (productId: string) => void
  saveForLater: () => void
  resetToSeed: () => void
}

const clampQty = (value: number) => Math.max(0, Math.min(99, value))

export const useBuilderStore = create<BuilderState>()(
  persist(
    (set, get) => ({
      quantities: { ...SEED_QUANTITIES },
      activeVariants: { ...SEED_ACTIVE_VARIANTS },
      expandedStepId: DEFAULT_EXPANDED_STEP_ID,
      lastSavedAt: null,
      hasHydrated: false,
      setHydrated: (value) => set({ hasHydrated: value }),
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
        set({ lastSavedAt: new Date().toISOString() })
      },
      resetToSeed: () =>
        set({
          quantities: { ...SEED_QUANTITIES },
          activeVariants: { ...SEED_ACTIVE_VARIANTS },
          expandedStepId: DEFAULT_EXPANDED_STEP_ID,
          lastSavedAt: null,
        }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => ({
        getItem: (name) => {
          try {
            const value = localStorage.getItem(name)
            if (value === null) return null
            JSON.parse(value)
            return value
          } catch {
            localStorage.removeItem(name)
            console.warn(`Cleared invalid saved configuration (${name})`)
            return null
          }
        },
        setItem: (name, value) => localStorage.setItem(name, value),
        removeItem: (name) => localStorage.removeItem(name),
      })),
      partialize: (state) => ({
        quantities: state.quantities,
        activeVariants: state.activeVariants,
        expandedStepId: state.expandedStepId,
        lastSavedAt: state.lastSavedAt,
      }),
      onRehydrateStorage: () => (_state, error) => {
        if (error) {
          console.error('Failed to rehydrate saved configuration', error)
        }
        useBuilderStore.getState().setHydrated(true)
      },
    },
  ),
)