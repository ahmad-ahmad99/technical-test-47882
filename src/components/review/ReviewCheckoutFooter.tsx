import { Box, Button, Link, Stack, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import type { Catalog } from '@/data/types'
import type { CartTotals } from '@/utils/pricing'
import { formatMoney } from '@/utils/pricing'

interface ReviewCheckoutFooterProps {
  isTabletViewport: boolean
  catalogMeta: Catalog
  totals: CartTotals
  saveMessage: string | null
  onCheckout: () => void
  onSave: () => void
}

export function ReviewCheckoutFooter({
  isTabletViewport,
  catalogMeta,
  totals,
  saveMessage,
  onCheckout,
  onSave,
}: ReviewCheckoutFooterProps) {
  const theme = useTheme()
  const review = theme.extended.review
  const tablet = review.tablet

  const totalPricesRow = (
    <Stack
      direction="row"
      alignItems="baseline"
      justifyContent="flex-end"
      aria-live="polite"
      aria-atomic="true"
      sx={{ gap: `${review.footer.totalPriceRowGapPx}px`, flexWrap: 'nowrap', flexShrink: 0 }}
    >
      <Typography
        component="span"
        sx={{
          fontFamily: theme.extended.fontFamily.gilroyMedium,
          fontWeight: 400,
          fontSize: review.footer.totalCompare.fontSizePx,
          lineHeight: `${review.footer.totalCompare.lineHeightPx}px`,
          letterSpacing: review.footer.totalCompare.letterSpacing,
          textDecoration: 'line-through',
          color: review.priceCompare,
          whiteSpace: 'nowrap',
        }}
      >
        {formatMoney(totals.compareAt)}
      </Typography>
      <Typography
        component="span"
        sx={{
          fontFamily: theme.extended.fontFamily.gilroyBold,
          fontWeight: 400,
          fontSize: review.footer.totalSale.fontSizePx,
          lineHeight: `${review.footer.totalSale.lineHeightPx}px`,
          letterSpacing: review.footer.totalSale.letterSpacing,
          textAlign: 'right',
          color: review.priceSale,
          whiteSpace: 'nowrap',
        }}
      >
        {formatMoney(totals.subtotal)}
      </Typography>
    </Stack>
  )

  const financingBadge = (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        borderRadius: `${review.footer.financingBadge.radiusPx}px`,
        pt: `${review.footer.financingBadge.paddingTopPx}px`,
        pr: `${review.footer.financingBadge.paddingRightPx}px`,
        pb: `${review.footer.financingBadge.paddingBottomPx}px`,
        pl: `${review.footer.financingBadge.paddingLeftPx}px`,
        bgcolor: review.footer.financingBadge.bg,
        color: review.footer.financingBadge.color,
        fontFamily: theme.extended.fontFamily.gilroyMedium,
        fontWeight: 400,
        fontSize: review.footer.financingBadge.fontSizePx,
        lineHeight: '100%',
        letterSpacing: review.footer.financingBadge.letterSpacing,
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      {catalogMeta.financingLabel}
    </Box>
  )

  const guaranteeBadgeImg = (
    <Box
      component="img"
      src="/products/guarantee-badge.png"
      alt={catalogMeta.guaranteeTitle}
      sx={{
        width: review.footer.guaranteeBadgeSizePx,
        height: review.footer.guaranteeBadgeSizePx,
        objectFit: 'contain',
        flexShrink: 0,
      }}
    />
  )

  const savingsAndCheckout = (
    <>
      <Stack
        sx={{
          width: '100%',
          pt: `${review.footer.savingsCheckoutBlock.paddingTopPx}px`,
          gap: `${review.footer.savingsCheckoutBlock.gapPx}px`,
        }}
      >
        {totals.savings > 0 && (
          <Typography
            sx={{
              fontFamily: theme.extended.fontFamily.gilroySemiBold,
              fontWeight: 400,
              fontSize: review.footer.savings.fontSizePx,
              lineHeight: '100%',
              letterSpacing: review.footer.savings.letterSpacing,
              textAlign: 'center',
              color: review.footer.savings.color,
            }}
          >
            {`Congrats! You're saving ${formatMoney(totals.savings)} on your security bundle!`}
          </Typography>
        )}
        <Button
          variant="contained"
          disableElevation
          fullWidth
          onClick={onCheckout}
          sx={{
            gap: `${review.footer.checkout.gapPx}px`,
            borderRadius: `${review.footer.checkout.radiusPx}px`,
            pt: `${review.footer.checkout.paddingTopPx}px`,
            pr: `${review.footer.checkout.paddingRightPx}px`,
            pb: `${review.footer.checkout.paddingBottomPx}px`,
            pl: `${review.footer.checkout.paddingLeftPx}px`,
            bgcolor: review.footer.checkout.bg,
            color: review.footer.checkout.color,
            fontFamily: theme.extended.fontFamily.ttNormsPro,
            fontWeight: review.footer.checkout.fontWeight,
            fontSize: review.footer.checkout.fontSizePx,
            lineHeight: '100%',
            textTransform: 'none',
            minHeight: 'unset',
            '&:hover': { bgcolor: review.footer.checkout.bg },
          }}
        >
          Checkout
        </Button>
      </Stack>
      <Link
        component="button"
        type="button"
        onClick={onSave}
        underline="always"
        sx={{
          display: 'block',
          width: '100%',
          mt: isTabletViewport ? `${review.footer.gapPx}px` : 0,
          border: 0,
          bgcolor: 'transparent',
          p: 0,
          fontFamily: theme.extended.fontFamily.gilroyRegularItalic,
          fontWeight: 400,
          fontSize: review.footer.saveForLaterLink.fontSizePx,
          lineHeight: review.footer.saveForLaterLink.lineHeight,
          letterSpacing: review.footer.saveForLaterLink.letterSpacing,
          textAlign: 'center',
          textDecoration: 'underline',
          color: review.footer.saveForLaterLink.color,
          cursor: 'pointer',
        }}
      >
        Save my system for later
      </Link>
      {saveMessage && (
        <Typography variant="body2" textAlign="center" sx={{ fontSize: 12, color: review.footer.savings.color }}>
          {saveMessage}
        </Typography>
      )}
    </>
  )

  if (isTabletViewport) {
    return (
      <Stack sx={{ width: '100%', minWidth: 0, gap: 0 }}>
        <Stack
          direction="row"
          alignItems="center"
          sx={{
            width: '100%',
            gap: `${tablet.promo.badgeTextGapPx}px`,
          }}
        >
          <Box
            component="img"
            src="/products/guarantee-badge.png"
            alt={catalogMeta.guaranteeTitle}
            sx={{
              width: tablet.promo.guaranteeBadgeSizePx,
              height: tablet.promo.guaranteeBadgeSizePx,
              objectFit: 'contain',
              flexShrink: 0,
            }}
          />
          <Typography
            component="div"
            sx={{
              flex: 1,
              minWidth: 0,
              alignSelf: 'center',
              fontFamily: theme.extended.fontFamily.gilroyRegular,
              fontWeight: 400,
              fontSize: tablet.returns.titleFontSizePx,
              lineHeight: tablet.returns.lineHeight,
              letterSpacing: tablet.returns.letterSpacing,
              textAlign: 'left',
              color: tablet.returns.color,
              verticalAlign: 'middle',
            }}
          >
            <Box component="span" sx={{ fontFamily: theme.extended.fontFamily.gilroySemiBold }}>
              {catalogMeta.returnsTitle}
            </Box>
            <br />
            <Box
              component="span"
              sx={{
                display: 'block',
                mt: `${tablet.returns.bodyMarginTopPx}px`,
                fontSize: tablet.returns.bodyFontSizePx,
                lineHeight: tablet.returns.lineHeight,
                letterSpacing: tablet.returns.letterSpacing,
              }}
            >
              {catalogMeta.returnsBody}
            </Box>
          </Typography>
        </Stack>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{
            width: '100%',
            pt: `${tablet.promo.blockGapPx}px`,
            gap: '8px',
          }}
        >
          {financingBadge}
          {totalPricesRow}
        </Stack>
        {savingsAndCheckout}
      </Stack>
    )
  }

  return (
    <Stack sx={{ width: '100%', pt: 0, gap: `${review.footer.gapPx}px` }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%' }}>
        {guaranteeBadgeImg}
        <Stack
          alignItems="flex-end"
          sx={{
            gap: `${review.footer.financingToTotalGapPx}px`,
            width: 'max-content',
            maxWidth: '100%',
            ml: 'auto',
            flexShrink: 0,
          }}
        >
          {financingBadge}
          {totalPricesRow}
        </Stack>
      </Stack>
      {savingsAndCheckout}
    </Stack>
  )
}