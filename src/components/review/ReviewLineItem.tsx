import { Box } from '@mui/material'
import { memo, useCallback } from 'react'
import type { ReviewLine } from '@/hooks/useReviewLines'
import { useBuilderStore } from '@/store/useBuilderStore'
import { linePricing } from '@/utils/pricing'
import { QuantityStepper } from '@/components/common/QuantityStepper'
import { PriceDisplay } from '@/components/common/PriceDisplay'
import { reviewLineTitleSx, reviewLineTrailingSx, reviewThumbCellSx } from './reviewLineGrid'
import { ReviewPlanTitle } from './ReviewPlanTitle'

interface ReviewLineItemProps {
  line: ReviewLine
  compact?: boolean
  tablet?: boolean
}

function ReviewLineItemComponent({ line, tablet = false }: ReviewLineItemProps) {
  const setQuantity = useBuilderStore((s) => s.setQuantity)
  const adjustQuantity = useBuilderStore((s) => s.adjustQuantity)
  const pricing = linePricing(line.product, line.quantity)
  const variantAsset = line.variantId
    ? line.product.variants?.find((variant) => variant.id === line.variantId)
    : undefined
  const thumb =
    variantAsset?.image ?? variantAsset?.thumbnailImage ?? line.product.image
  const displayName = line.product.name
  const isPlan = line.category === 'plan'

  const handleSet = useCallback(
    (value: number) => setQuantity(line.product.id, value, line.variantId),
    [line.product.id, line.variantId, setQuantity],
  )
  const handleDecrement = useCallback(
    () => adjustQuantity(line.product.id, -1, line.variantId),
    [adjustQuantity, line.product.id, line.variantId],
  )
  const handleIncrement = useCallback(
    () => adjustQuantity(line.product.id, 1, line.variantId),
    [adjustQuantity, line.product.id, line.variantId],
  )

  return (
    <Box sx={{ display: 'contents' }}>
      {!isPlan && (
        <Box sx={(theme) => reviewThumbCellSx(theme)}>
          <Box
            component="img"
            src={thumb}
            alt=""
            sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </Box>
      )}
      {isPlan ? (
        <ReviewPlanTitle name={displayName} />
      ) : (
        <Box component="div" className="review-line-title" sx={(theme) => reviewLineTitleSx(theme)}>
          {displayName}
        </Box>
      )}
      <Box className="review-line-trailing" sx={(theme) => reviewLineTrailingSx(theme, { tablet })}>
        {!isPlan && (
          <Box className="review-line-stepper">
            <QuantityStepper
              appearance="review"
              ariaLabel={`${displayName} quantity`}
              value={line.quantity}
              onChange={handleSet}
              onDecrement={handleDecrement}
              onIncrement={handleIncrement}
            />
          </Box>
        )}
        <Box className="review-line-price">
          <PriceDisplay
            compareAt={pricing.compareTotal}
            price={pricing.isFree ? 0 : pricing.saleTotal}
            suffix={line.product.priceSuffix}
            isFree={pricing.isFree}
            emphasize="review"
          />
        </Box>
      </Box>
    </Box>
  )
}

export const ReviewLineItem = memo(ReviewLineItemComponent)