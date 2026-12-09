import { catalog } from '@/data/seed'
import type { BuilderStep, CatalogProduct } from '@/data/types'
import { makeLineItemKey } from './lineItemKey'

export function getAllProducts(): CatalogProduct[] {
  return catalog.steps.flatMap((step) => step.products)
}

export function findProduct(productId: string): CatalogProduct | undefined {
  return getAllProducts().find((product) => product.id === productId)
}

export function getStepById(stepId: string): BuilderStep | undefined {
  return catalog.steps.find((step) => step.id === stepId)
}

export function countSelectedProductsInStep(step: BuilderStep, quantities: Record<string, number>): number {
  return step.products.reduce((count, product) => {
    if (product.variants?.length) {
      const hasQty = product.variants.some(
        (variant) => (quantities[makeLineItemKey(product.id, variant.id)] ?? 0) > 0,
      )
      return hasQty ? count + 1 : count
    }
    return (quantities[product.id] ?? 0) > 0 ? count + 1 : count
  }, 0)
}

export function productTotalQuantity(product: CatalogProduct, quantities: Record<string, number>): number {
  if (product.variants?.length) {
    return product.variants.reduce(
      (sum, variant) => sum + (quantities[makeLineItemKey(product.id, variant.id)] ?? 0),
      0,
    )
  }
  return quantities[product.id] ?? 0
}