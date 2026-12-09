export type StepIcon = 'camera' | 'shield' | 'sensor' | 'grid'

export type ReviewCategory = 'cameras' | 'sensors' | 'accessories' | 'plan'

export interface ProductVariant {
  id: string
  label: string
  swatchImage: string
  thumbnailImage?: string
  image?: string
}

export interface CatalogProduct {
  id: string
  name: string
  description: string
  learnMoreUrl?: string
  image: string
  badge?: string
  compareAtPrice: number
  price: number
  priceSuffix?: string
  isFree?: boolean
  required?: boolean
  variants?: ProductVariant[]
  defaultVariantId?: string
  reviewCategory: ReviewCategory
}

export interface BuilderStep {
  id: string
  order: number
  title: string
  icon: StepIcon
  reviewCategory: ReviewCategory
  nextStepTitle: string
  products: CatalogProduct[]
}

export interface ShippingLine {
  id: string
  label: string
  icon: 'truck'
  compareAtPrice: number
  price: number
  isFree: boolean
}

export interface Catalog {
  steps: BuilderStep[]
  shipping: ShippingLine
  financingLabel: string
  guaranteeTitle: string
  guaranteeSubtitle: string
  returnsTitle: string
  returnsBody: string
}

export interface SelectionEntry {
  productId: string
  variantId?: string
  quantity: number
}

export type QuantityMap = Record<string, number>