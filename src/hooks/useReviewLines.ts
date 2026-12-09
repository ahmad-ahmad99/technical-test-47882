import { useMemo } from 'react'
import { catalog } from '@/data/seed'
import type { CatalogProduct, ReviewCategory } from '@/data/types'
import { useBuilderStore } from '@/store/useBuilderStore'
import { findProduct, getAllProducts } from '@/utils/catalog'
import { parseLineItemKey } from '@/utils/lineItemKey'
import { linePricing } from '@/utils/pricing'

export interface ReviewLine {
  key: string
  product: CatalogProduct
  variantId?: string
  variantLabel?: string
  quantity: number
  category: ReviewCategory
}

const CATEGORY_ORDER: ReviewCategory[] = ['cameras', 'sensors', 'accessories', 'plan']
const CATEGORY_LABELS: Record<ReviewCategory, string> = {
  cameras: 'Cameras',
  sensors: 'Sensors',
  accessories: 'Accessories',
  plan: 'Plan',
}

export function useReviewLines() {
  const quantities = useBuilderStore((s) => s.quantities)

  const lines = useMemo(() => {
    const result: ReviewLine[] = []
    Object.entries(quantities).forEach(([key, quantity]) => {
      if (quantity <= 0) return
      const { productId, variantId } = parseLineItemKey(key)
      const product = findProduct(productId)
      if (!product) return
      const variantLabel = variantId
        ? product.variants?.find((variant) => variant.id === variantId)?.label
        : undefined
      result.push({
        key,
        product,
        variantId,
        variantLabel,
        quantity,
        category: product.reviewCategory,
      })
    })

    return result.sort((a, b) => {
      const categoryDiff =
        CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category)
      if (categoryDiff !== 0) return categoryDiff
      return a.product.name.localeCompare(b.product.name)
    })
  }, [quantities])

  const grouped = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      label: CATEGORY_LABELS[category],
      items: lines.filter((line) => line.category === category),
    })).filter((group) => group.items.length > 0)
  }, [lines])

  const pricingLines = useMemo(
    () => lines.map((line) => linePricing(line.product, line.quantity)),
    [lines],
  )

  return { lines, grouped, pricingLines, catalogMeta: catalog, allProducts: getAllProducts() }
}