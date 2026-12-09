import type { CatalogProduct, ShippingLine } from '@/data/types'

export function formatMoney(amount: number, suffix = ''): string {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
  return suffix ? `${formatted}${suffix}` : formatted
}

export interface LinePricing {
  compareTotal: number
  saleTotal: number
  quantity: number
  unitCompare: number
  unitSale: number
  priceSuffix?: string
  isFree?: boolean
}

export function linePricing(product: CatalogProduct, quantity: number): LinePricing {
  return {
    quantity,
    unitCompare: product.compareAtPrice,
    unitSale: product.price,
    compareTotal: product.compareAtPrice * quantity,
    saleTotal: product.isFree ? 0 : product.price * quantity,
    priceSuffix: product.priceSuffix,
    isFree: product.isFree,
  }
}

export interface CartTotals {
  compareAt: number
  subtotal: number
  savings: number
}

export function computeCartTotals(
  lines: LinePricing[],
  shipping: ShippingLine,
  options?: { includeShippingCompare?: boolean },
): CartTotals {
  const includeShippingCompare = options?.includeShippingCompare ?? true
  const itemCompare = lines.reduce((sum, line) => {
    const useCompare = line.compareTotal > line.saleTotal ? line.compareTotal : line.saleTotal
    return sum + useCompare
  }, 0)
  const itemSale = lines.reduce((sum, line) => sum + line.saleTotal, 0)
  const compareAt =
    itemCompare + (includeShippingCompare && shipping.compareAtPrice > shipping.price
      ? shipping.compareAtPrice
      : shipping.price)
  const subtotal = itemSale + shipping.price
  return {
    compareAt,
    subtotal,
    savings: Math.max(0, compareAt - subtotal),
  }
}