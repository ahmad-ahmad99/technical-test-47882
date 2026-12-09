import type { CatalogProduct } from '@/data/types'

/** Main product photo for the active variant (falls back to catalog default image). */
export function resolveProductHeroImage(product: CatalogProduct, variantId?: string): string {
  if (!variantId || !product.variants?.length) return product.image
  const variant = product.variants.find((entry) => entry.id === variantId)
  return variant?.image ?? product.image
}