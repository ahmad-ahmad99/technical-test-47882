import { describe, expect, it } from 'vitest'
import { computeCartTotals, formatMoney, linePricing } from './pricing'
import type { CatalogProduct, ShippingLine } from '@/data/types'

const baseProduct: CatalogProduct = {
  id: 'test-product',
  name: 'Test',
  description: 'Desc',
  image: '/x.png',
  price: 10,
  compareAtPrice: 20,
  learnMoreUrl: '#',
  reviewCategory: 'sensors',
  isFree: false,
}

const freeShipping: ShippingLine = {
  id: 'shipping',
  label: 'Shipping',
  icon: 'truck',
  price: 0,
  compareAtPrice: 5.99,
  isFree: true,
}

describe('formatMoney', () => {
  it('formats USD with two decimals', () => {
    expect(formatMoney(19.2)).toBe('$19.20')
  })
})

describe('linePricing', () => {
  it('zeros sale total when product is free', () => {
    const pricing = linePricing({ ...baseProduct, isFree: true }, 2)
    expect(pricing.saleTotal).toBe(0)
    expect(pricing.compareTotal).toBe(40)
  })
})

describe('computeCartTotals', () => {
  it('includes shipping compare in savings when shipping is discounted', () => {
    const lines = [linePricing(baseProduct, 1)]
    const totals = computeCartTotals(lines, freeShipping)
    expect(totals.subtotal).toBe(10)
    expect(totals.compareAt).toBeCloseTo(25.99, 2)
    expect(totals.savings).toBeCloseTo(15.99, 2)
  })
})