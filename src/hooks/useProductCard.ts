import { useCallback, type KeyboardEvent } from 'react'
import type { CatalogProduct } from '@/data/types'
import { useBuilderStore } from '@/store/useBuilderStore'
import { productTotalQuantity } from '@/utils/catalog'
import { makeLineItemKey } from '@/utils/lineItemKey'
import { resolveProductHeroImage } from '@/utils/productImage'
import { useTabletViewport } from '@/hooks/useTabletViewport'

export interface UseProductCardOptions {
  product: CatalogProduct
  stepId?: string
  layout?: 'horizontal' | 'compact'
  sliderMobile?: boolean
}

export function useProductCard({ product, stepId, layout, sliderMobile = false }: UseProductCardOptions) {
  const isTabletViewport = useTabletViewport()
  const isTabletCameraCard =
    layout !== 'horizontal' && isTabletViewport && stepId === 'cameras'

  const quantities = useBuilderStore((s) => s.quantities)
  const activeVariants = useBuilderStore((s) => s.activeVariants)
  const setActiveVariant = useBuilderStore((s) => s.setActiveVariant)
  const setQuantity = useBuilderStore((s) => s.setQuantity)
  const adjustQuantity = useBuilderStore((s) => s.adjustQuantity)
  const selectPlan = useBuilderStore((s) => s.selectPlan)

  const activeVariantId =
    activeVariants[product.id] ?? product.defaultVariantId ?? product.variants?.[0]?.id
  const image = resolveProductHeroImage(product, activeVariantId)
  const quantity = quantities[makeLineItemKey(product.id, activeVariantId)] ?? 0
  const isSelected = productTotalQuantity(product, quantities) > 0
  const hasVariants = Boolean(product.variants && product.variants.length > 0 && activeVariantId)
  const isPlan = product.reviewCategory === 'plan'
  const variantWrap = product.variants != null && product.variants.length > 2

  const handleVariantSelect = useCallback(
    (variantId: string) => setActiveVariant(product.id, variantId),
    [product.id, setActiveVariant],
  )

  const handleQuantityChange = useCallback(
    (value: number) => setQuantity(product.id, value, activeVariantId),
    [activeVariantId, product.id, setQuantity],
  )

  const handleDecrement = useCallback(
    () => adjustQuantity(product.id, -1, activeVariantId),
    [activeVariantId, adjustQuantity, product.id],
  )

  const handleIncrement = useCallback(
    () => adjustQuantity(product.id, 1, activeVariantId),
    [activeVariantId, adjustQuantity, product.id],
  )

  const handlePlanSelect = useCallback(() => {
    if (isPlan) selectPlan(product.id)
  }, [isPlan, product.id, selectPlan])

  const handlePlanKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!isPlan) return
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        selectPlan(product.id)
      }
    },
    [isPlan, product.id, selectPlan],
  )

  return {
    isTabletCameraCard,
    sliderMobile,
    activeVariantId,
    image,
    quantity,
    isSelected,
    hasVariants,
    isPlan,
    variantWrap,
    handlers: {
      onVariantSelect: handleVariantSelect,
      onQuantityChange: handleQuantityChange,
      onDecrement: handleDecrement,
      onIncrement: handleIncrement,
      onPlanSelect: handlePlanSelect,
      onPlanKeyDown: handlePlanKeyDown,
    },
  }
}