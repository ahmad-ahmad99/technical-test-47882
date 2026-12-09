import { Box, Stack, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { useReviewPanel } from '@/hooks/useReviewPanel'
import { CheckoutDialog } from './CheckoutDialog'
import { ReviewCheckoutFooter } from './ReviewCheckoutFooter'
import { ReviewLineItemsSection } from './ReviewLineItemsSection'
import { ReviewTitleBlock } from './ReviewTitleBlock'

export function ReviewPanel() {
  const theme = useTheme()
  const {
    isTabletViewport,
    grouped,
    catalogMeta,
    totals,
    checkoutOpen,
    saveMessage,
    openCheckout,
    closeCheckout,
    handleSave,
  } = useReviewPanel()
  const review = theme.extended.review
  const card = review.card
  const tablet = review.tablet
  const mobileReview = review.mobile

  const kickerInsetXPx = card.kickerInsetXPx
  const reviewInsetXPx = card.reviewSectionInsetXPx
  const mobilePagePad = theme.extended.builder.mobile.pagePaddingXPx

  const kickerInset = {
    pl: { xs: `${mobilePagePad}px`, md: `${kickerInsetXPx}px` },
    pr: { xs: `${mobilePagePad}px`, md: `${kickerInsetXPx}px` },
    boxSizing: 'border-box' as const,
  }

  const reviewBodyShell = {
    opacity: 1,
    boxSizing: 'border-box' as const,
    width: '100%',
    pt: `${card.headerPaddingTopPx}px`,
    pr: { xs: `${mobilePagePad}px`, md: `${reviewInsetXPx}px` },
    pb: `${card.headerPaddingBottomPx}px`,
    pl: { xs: `${mobilePagePad}px`, md: `${reviewInsetXPx}px` },
    gap: `${card.headerGapPx}px`,
  }

  const checkoutFooter = (
    <ReviewCheckoutFooter
      isTabletViewport={isTabletViewport}
      catalogMeta={catalogMeta}
      totals={totals}
      saveMessage={saveMessage}
      onCheckout={openCheckout}
      onSave={handleSave}
    />
  )

  return (
    <Box
      sx={{
        width: '100%',
        opacity: 1,
        borderRadius: { xs: 0, md: `${card.radiusPx}px` },
        bgcolor: review.surface,
        overflow: 'hidden',
      }}
    >
      <Stack
        sx={{
          pt: `${card.paddingTopPx}px`,
          gap: `${card.gapPx}px`,
          width: '100%',
        }}
      >
        <Typography
          component="span"
          sx={{
            ...kickerInset,
            display: 'block',
            fontFamily: theme.extended.fontFamily.gilroyMedium,
            fontWeight: 400,
            fontSize: { xs: mobileReview.kickerFontSizePx, md: 12 },
            lineHeight: '100%',
            letterSpacing: '1.6px',
            textTransform: 'uppercase',
            verticalAlign: 'middle',
            color: review.kicker,
          }}
        >
          REVIEW
        </Typography>

        <Stack sx={reviewBodyShell}>
          {isTabletViewport ? (
            <Stack
              direction="row"
              alignItems="flex-start"
              sx={{
                width: '100%',
                gap: `${tablet.columnGapPx}px`,
              }}
            >
              <Stack sx={{ flex: '1 1 0%', minWidth: 0, gap: `${card.headerGapPx}px` }}>
                <ReviewTitleBlock />
                <ReviewLineItemsSection
                  grouped={grouped}
                  shipping={catalogMeta.shipping}
                  isTabletViewport={isTabletViewport}
                />
              </Stack>
              <Stack
                sx={{
                  flex: '1 1 0%',
                  minWidth: 0,
                  alignSelf: 'stretch',
                }}
              >
                {checkoutFooter}
              </Stack>
            </Stack>
          ) : (
            <>
              <ReviewTitleBlock />
              <ReviewLineItemsSection
                grouped={grouped}
                shipping={catalogMeta.shipping}
                isTabletViewport={isTabletViewport}
              />
              {checkoutFooter}
            </>
          )}
        </Stack>
      </Stack>

      <CheckoutDialog open={checkoutOpen} onClose={closeCheckout} />
    </Box>
  )
}