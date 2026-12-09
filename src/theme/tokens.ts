/** Layout + type scale aligned to Figma desktop (Frame 1735 / 68-9663). */
export const figmaTokens = {
  layout: {
    pageMaxWidth: 1392,
    pagePaddingX: { xs: 16, lg: 24 },
    pagePaddingY: { xs: 16, lg: 32 },
    columnGap: { xs: 24, lg: 20 },
    builderFlex: { lg: '1 1 62%' },
    reviewFlex: { lg: '1 1 38%' },
    reviewStickyTop: 24,
  },
  radius: {
    sheet: 16,
    card: 12,
    button: 12,
    chip: 999,
    stepper: 8,
  },
  spacing: {
    stepHeaderPy: 20,
    stepContentPx: { xs: 16, lg: 24 },
    stepContentPb: 24,
    cardPadding: { xs: 16, lg: 16 },
    cardGap: 12,
    productGridGap: { xs: 12, lg: 12 },
  },
  typography: {
    stepLabel: { fontSize: 11, fontWeight: 600, letterSpacing: '0.08em' },
    stepTitle: { fontSize: { xs: 22, lg: 28 }, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15 },
    stepStatus: { fontSize: 14, fontWeight: 600 },
    collapsedStepTitle: { fontSize: 16, fontWeight: 700 },
    productTitle: { fontSize: 16, fontWeight: 700, lineHeight: 1.25 },
    productBody: { fontSize: 13, fontWeight: 400, lineHeight: 1.45 },
    reviewKicker: { fontSize: 11, fontWeight: 600, letterSpacing: '0.08em' },
    reviewTitle: { fontSize: 22, fontWeight: 700 },
    reviewBody: { fontSize: 13, lineHeight: 1.5 },
    categoryLabel: { fontSize: 11, fontWeight: 600, letterSpacing: '0.06em' },
    totalPrice: { fontSize: 32, fontWeight: 800 },
  },
  border: {
    card: 1,
    cardSelected: 2,
  },
} as const