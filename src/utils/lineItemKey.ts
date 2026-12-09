export function makeLineItemKey(productId: string, variantId?: string): string {
  return variantId ? `${productId}::${variantId}` : productId
}

export function parseLineItemKey(key: string): { productId: string; variantId?: string } {
  const [productId, variantId] = key.split('::')
  return { productId, variantId }
}