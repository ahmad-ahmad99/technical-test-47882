import { Stack, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { formatMoney } from '@/utils/pricing'

interface PriceDisplayProps {
  compareAt?: number
  price: number
  suffix?: string
  isFree?: boolean
  orientation?: 'vertical' | 'horizontal'
  emphasize?: 'default' | 'review' | 'builder'
  dense?: boolean
}

export function PriceDisplay({
  compareAt,
  price,
  suffix = '',
  isFree = false,
  orientation = 'vertical',
  emphasize = 'default',
  dense = false,
}: PriceDisplayProps) {
  const theme = useTheme()
  const showCompare = compareAt !== undefined && compareAt > price

  if (emphasize === 'builder') {
    const mobilePricePx = theme.extended.builder.mobile.productCard.priceFontSizePx
    const pc = theme.extended.builder.productCard
    const builderPriceType = {
      fontFamily: theme.extended.fontFamily.gilroyRegular,
      fontWeight: 400,
      fontSize: mobilePricePx,
      lineHeight: 1,
      letterSpacing: '0.6px',
      textAlign: 'right' as const,
      verticalAlign: 'middle',
      [theme.breakpoints.between('md', 'lg')]: {
        fontSize: pc.tabletBuilderPriceFontSizePx,
      },
      [theme.breakpoints.up('lg')]: {
        fontSize: 16,
      },
    }

    return (
      <Stack spacing={0.5} alignItems="flex-end" justifyContent="center" sx={{ flexShrink: 0 }}>
        {showCompare && (
          <Typography
            sx={{
              ...builderPriceType,
              color: pc.priceCompareColor,
              textDecoration: 'line-through',
            }}
          >
            {formatMoney(compareAt, suffix)}
          </Typography>
        )}
        <Typography
          sx={{
            ...builderPriceType,
            color: isFree ? 'success.main' : pc.priceColor,
          }}
        >
          {isFree ? 'FREE' : formatMoney(price, suffix)}
        </Typography>
      </Stack>
    )
  }

  const saleColor =
    emphasize === 'review'
      ? theme.extended.review.priceSale
      : 'text.primary'

  const reviewMobile = theme.extended.review.mobile
  const reviewCompareTypography = {
    fontFamily: theme.extended.fontFamily.gilroyMedium,
    fontWeight: 400,
    fontSize: { xs: reviewMobile.lineItemPriceFontSizePx, md: 14 },
    textAlign: 'right' as const,
    lineHeight: `${reviewMobile.lineItemTextLineHeightPx}px`,
    letterSpacing: reviewMobile.lineItemLetterSpacing,
    verticalAlign: 'middle' as const,
  }

  const reviewSaleTypography = {
    ...reviewCompareTypography,
    fontFamily: theme.extended.fontFamily.gilroySemiBold,
    color: theme.extended.review.priceSale,
  }

  const isReview = emphasize === 'review'
  const showCompareRow = showCompare || isReview

  return (
    <Stack
      spacing={0}
      alignItems={orientation === 'vertical' ? 'flex-end' : 'center'}
      direction={orientation === 'horizontal' ? 'row' : 'column'}
      sx={{
        gap: orientation === 'horizontal' ? 1 : 0,
        ...(isReview ? { minHeight: '32px', flexShrink: 0, justifyContent: 'center' } : {}),
      }}
    >
      {showCompareRow && (
        <Typography
          variant="body2"
          sx={{
            ...(isReview ? reviewCompareTypography : {}),
            color: isReview ? theme.extended.review.priceCompare : theme.extended.price.compare,
            textDecoration: 'line-through',
            fontWeight: isReview ? 400 : 500,
            lineHeight: isReview ? `${reviewMobile.lineItemTextLineHeightPx}px` : 1.2,
            fontSize: dense ? 11 : isReview ? reviewCompareTypography.fontSize : undefined,
            ...(isReview
              ? {
                  visibility: showCompare ? 'visible' : 'hidden',
                  minHeight: '16px',
                }
              : {}),
          }}
          aria-hidden={isReview && !showCompare}
        >
          {showCompare ? formatMoney(compareAt, suffix) : '\u00a0'}
        </Typography>
      )}
      <Typography
        variant="subtitle1"
        sx={{
          ...(emphasize === 'review' ? reviewSaleTypography : {}),
          color: isFree
            ? emphasize === 'review'
              ? theme.extended.review.priceSale
              : 'success.main'
            : emphasize === 'review'
              ? theme.extended.review.priceSale
              : saleColor,
          fontWeight: emphasize === 'review' ? 400 : 700,
          lineHeight:
            emphasize === 'review' ? `${reviewMobile.lineItemTextLineHeightPx}px` : 1.2,
          fontSize: dense ? 13 : emphasize === 'review' ? reviewSaleTypography.fontSize : undefined,
        }}
      >
        {isFree ? 'FREE' : formatMoney(price, suffix)}
      </Typography>
    </Stack>
  )
}