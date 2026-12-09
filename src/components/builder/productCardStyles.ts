import type { Theme } from '@mui/material/styles'

export function productCardBadgeChipSx(theme: Theme) {
  const pc = theme.extended.builder.productCard
  return {
    height: `${pc.badgeHeightPx}px`,
    bgcolor: pc.badgeBg,
    color: pc.badgeTextColor,
    borderRadius: `${pc.badgeRadiusPx}px`,
    '& .MuiChip-label': {
      px: `${pc.badgePaddingX}px`,
      py: `${pc.badgePaddingY}px`,
      fontFamily: theme.extended.fontFamily.gilroySemiBold,
      fontSize: 10,
      lineHeight: 1,
    },
  }
}

export const learnMoreLinkSx = (fontSize: number | string, learnMoreColor: string) => ({
  fontSize,
  color: learnMoreColor,
  textDecoration: 'underline',
  whiteSpace: 'nowrap' as const,
})