import { Box, Stack, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import type { ReviewCategory } from '@/data/types'
import { ReviewLineItem } from './ReviewLineItem'
import { ReviewShippingRow } from './ReviewShippingRow'
import { reviewLineListSx } from './reviewLineGrid'
import type { ReviewLine } from '@/hooks/useReviewLines'
import type { ShippingLine } from '@/data/types'

interface ReviewGroup {
  category: ReviewCategory
  label: string
  items: ReviewLine[]
}

interface ReviewLineItemsSectionProps {
  grouped: ReviewGroup[]
  shipping: ShippingLine
  isTabletViewport: boolean
}

export function ReviewLineItemsSection({
  grouped,
  shipping,
  isTabletViewport,
}: ReviewLineItemsSectionProps) {
  const theme = useTheme()
  const review = theme.extended.review
  const card = review.card
  const mobileReview = review.mobile

  const sectionShell = {
    opacity: 1,
    width: '100%',
    pt: `${card.sectionPaddingTopPx}px`,
    gap: `${card.sectionGapPx}px`,
    borderTop: '1px solid',
    borderColor: review.sectionBorder,
  }

  return (
    <>
      {grouped.map((group) => (
        <Stack key={group.category} sx={sectionShell}>
          <Typography
            component="span"
            sx={{
              display: 'block',
              fontFamily: theme.extended.fontFamily.gilroyRegular,
              fontWeight: 400,
              fontSize: { xs: mobileReview.categoryFontSizePx, md: 12 },
              lineHeight: '16px',
              letterSpacing: '0.03em',
              textAlign: 'left',
              textTransform: 'uppercase',
              color: review.category,
            }}
          >
            {group.label}
          </Typography>
          <Box sx={(t) => reviewLineListSx(t, { tablet: isTabletViewport })}>
            {group.items.map((line) => (
              <ReviewLineItem key={line.key} line={line} compact tablet={isTabletViewport} />
            ))}
          </Box>
        </Stack>
      ))}
      <Box sx={sectionShell}>
        <Box sx={(t) => reviewLineListSx(t, { tablet: isTabletViewport })}>
          <ReviewShippingRow shipping={shipping} />
        </Box>
      </Box>
    </>
  )
}