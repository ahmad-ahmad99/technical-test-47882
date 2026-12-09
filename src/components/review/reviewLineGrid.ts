import type { Theme } from '@mui/material/styles'

/** thumb | title | [stepper + 16px + price] — quantity sits next to prices. */
export function reviewLineListSx(theme: Theme, _options?: { tablet?: boolean }) {
  const li = theme.extended.review.lineItem
  return {
    display: 'grid',
    width: '100%',
    alignItems: 'center',
    gridTemplateColumns: `${li.thumbSizePx}px minmax(0, 1fr) minmax(0, max-content)`,
    columnGap: `${li.imageTitleGapPx}px`,
    rowGap: `${li.rowGapPx}px`,
    '& > .review-line-title--plan': {
      alignSelf: 'center',
    },
    '& > .review-line-trailing': {
      alignSelf: 'center',
      justifySelf: 'end',
      width: 'max-content',
      maxWidth: '100%',
    },
  }
}

export function reviewLineTitleSx(theme: Theme) {
  const mob = theme.extended.review.mobile
  return {
    minWidth: 0,
    whiteSpace: 'normal' as const,
    wordBreak: 'break-word' as const,
    fontFamily: theme.extended.fontFamily.gilroyMedium,
    fontWeight: 400,
    fontSize: { xs: mob.lineItemTitleFontSizePx, md: 14 },
    lineHeight: `${mob.lineItemTextLineHeightPx}px`,
    letterSpacing: mob.lineItemLetterSpacing,
    color: theme.extended.review.lineItem.nameColor,
    verticalAlign: 'middle',
  }
}

const reviewPriceStackHeightPx = 32

export function reviewPlanTitleRowSx(theme: Theme) {
  const plan = theme.extended.review.lineItem.planTitle
  return {
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    minHeight: `${reviewPriceStackHeightPx}px`,
    columnGap: `${plan.iconTitleGapPx}px`,
  }
}

export function reviewPlanTitleTextSx(theme: Theme) {
  const plan = theme.extended.review.lineItem.planTitle
  return {
    fontFamily: theme.extended.fontFamily.gilroyBold,
    fontWeight: 400,
    fontSize: plan.fontSizePx,
    lineHeight: plan.lineHeight,
    letterSpacing: plan.letterSpacing,
    marginTop: `${plan.textMarginTopPx}px`,
    color: plan.baseColor,
  }
}

export function reviewThumbCellSx(theme: Theme) {
  const li = theme.extended.review.lineItem
  return {
    width: li.thumbSizePx,
    height: li.thumbSizePx,
    borderRadius: `${li.thumbRadiusPx}px`,
    bgcolor: li.thumbBg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexShrink: 0,
  }
}

export function reviewLineTrailingSx(theme: Theme, options?: { tablet?: boolean }) {
  const li = theme.extended.review.lineItem
  const tablet = options?.tablet
  const stepperGap = tablet ? theme.extended.review.tablet.lineItem.stepperPriceGapPx : li.stepperPriceGapPx
  const priceBlockPx = reviewPriceStackHeightPx
  return {
    display: 'flex',
    flexDirection: 'row' as const,
    alignItems: 'center',
    flexShrink: 0,
    columnGap: `${stepperGap}px`,
    '& .review-line-stepper': {
      display: 'flex',
      alignItems: 'center',
      height: `${priceBlockPx}px`,
      flexShrink: 0,
    },
    '& .review-line-price': {
      display: 'flex',
      alignItems: 'center',
      minHeight: `${priceBlockPx}px`,
      flexShrink: 0,
    },
  }
}