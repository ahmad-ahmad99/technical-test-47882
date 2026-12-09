import { Box } from '@mui/material'
import type { ShippingLine } from '@/data/types'
import { PriceDisplay } from '@/components/common/PriceDisplay'
import {
  reviewLineTitleSx,
  reviewLineTrailingSx,
  reviewThumbCellSx,
} from './reviewLineGrid'
import { ReviewFastShippingTruckIcon } from './icons/ReviewFastShippingTruckIcon'

interface ReviewShippingRowProps {
  shipping: ShippingLine
}

export function ReviewShippingRow({ shipping }: ReviewShippingRowProps) {
  return (
    <Box sx={{ display: 'contents' }}>
      <Box sx={(theme) => reviewThumbCellSx(theme)}>
        <ReviewFastShippingTruckIcon />
      </Box>
      <Box className="review-line-title" sx={(theme) => reviewLineTitleSx(theme)}>
        {shipping.label}
      </Box>
      <Box className="review-line-trailing" sx={(theme) => reviewLineTrailingSx(theme)}>
        <Box className="review-line-price">
          <PriceDisplay
            compareAt={shipping.compareAtPrice}
            price={shipping.price}
            isFree={shipping.isFree}
            emphasize="review"
          />
        </Box>
      </Box>
    </Box>
  )
}