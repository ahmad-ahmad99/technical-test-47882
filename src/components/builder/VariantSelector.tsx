import { Box, Button, Typography } from '@mui/material'
import type { Theme } from '@mui/material/styles'
import type { ProductVariant } from '@/data/types'

interface VariantSelectorProps {
  variants: ProductVariant[]
  activeVariantId: string
  productImage: string
  onSelect: (variantId: string) => void
  /** Equal-width chips in one row (tablet grid cards) */
  fluid?: boolean
  /** Fixed-size chips that wrap (mobile slider, tablet camera cards) */
  wrap?: boolean
  density?: 'default' | 'tablet'
}

function chipMetrics(theme: Theme, density: 'default' | 'tablet') {
  const pc = theme.extended.builder.productCard
  if (density === 'tablet') {
    return {
      widthPx: pc.tabletVariantWidthPx,
      heightPx: pc.tabletVariantHeightPx,
      thumbPx: pc.tabletVariantThumbPx,
      fontSizePx: pc.tabletVariantFontSizePx,
      paddingX: 2,
    }
  }
  return {
    widthPx: pc.variantWidthPx,
    heightPx: pc.variantHeightPx,
    thumbPx: pc.variantThumbPx,
    fontSizePx: 10,
    paddingX: pc.variantPaddingX,
  }
}

function variantChipButtonSx(
  theme: Theme,
  isActive: boolean,
  options: { fluid: boolean; wrap: boolean; density: 'default' | 'tablet' },
) {
  const pc = theme.extended.builder.productCard
  const { fluid, wrap, density } = options
  const chip = chipMetrics(theme, density)
  const fixedWidth = wrap || !(fluid && !wrap) ? chip.widthPx : undefined
  return {
    width: fluid && !wrap ? '100%' : fixedWidth,
    minWidth: fluid && !wrap ? 0 : fixedWidth,
    maxWidth: fluid && !wrap ? '100%' : fixedWidth,
    height: chip.heightPx,
    minHeight: chip.heightPx,
    flexShrink: 0,
    px: `${chip.paddingX}px`,
    py: `${pc.variantPaddingY}px`,
    borderRadius: `${pc.variantRadiusPx}px`,
    borderStyle: 'solid',
    borderWidth: '0.5px',
    borderColor: isActive ? pc.variantBorderActive : pc.variantBorderInactive,
    bgcolor: pc.variantSurface,
    color: pc.titleColor,
    gap: '2px',
    textTransform: 'none',
    justifyContent: 'flex-start',
    alignItems: 'center',
    overflow: 'hidden',
    '&:hover': {
      borderColor: isActive ? pc.variantBorderActive : pc.variantBorderInactive,
      bgcolor: pc.variantSurface,
    },
  }
}

export function VariantSelector({
  variants,
  activeVariantId,
  productImage,
  onSelect,
  fluid = false,
  wrap = false,
  density = 'default',
}: VariantSelectorProps) {
  const columnCount = Math.min(variants.length, 3)

  return (
    <Box
      sx={(theme) => {
        const pc = theme.extended.builder.productCard
        if (wrap) {
          return {
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            gap: `${pc.variantGapPx}px`,
            width: '100%',
            maxWidth: '100%',
          }
        }
        const fixedCols = `repeat(${columnCount}, ${pc.variantWidthPx}px)`
        const fluidCols = `repeat(${columnCount}, minmax(0, 1fr))`
        return {
          display: 'grid',
          gridTemplateColumns: fluid ? fluidCols : fixedCols,
          gap: `${pc.variantGapPx}px`,
          width: fluid ? '100%' : 'max-content',
          maxWidth: '100%',
          overflow: 'hidden',
        }
      }}
    >
      {variants.map((variant) => {
        const isActive = variant.id === activeVariantId
        const thumb = variant.thumbnailImage ?? variant.swatchImage ?? productImage
        return (
          <Button
            key={variant.id}
            onClick={() => onSelect(variant.id)}
            variant="outlined"
            aria-pressed={isActive}
            aria-label={variant.label}
            sx={(theme) => variantChipButtonSx(theme, isActive, { fluid, wrap, density })}
          >
            <Box
              component="img"
              src={thumb}
              alt=""
              sx={(theme) => {
                const chip = chipMetrics(theme, density)
                return {
                  width: chip.thumbPx,
                  height: chip.thumbPx,
                  objectFit: 'contain',
                  flexShrink: 0,
                  display: 'block',
                }
              }}
            />
            <Typography
              component="span"
              sx={(theme) => {
                const pc = theme.extended.builder.productCard
                const chip = chipMetrics(theme, density)
                return {
                  fontFamily: theme.extended.fontFamily.gilroyMedium,
                  fontWeight: 400,
                  fontSize: fluid && !wrap ? 9 : chip.fontSizePx,
                  lineHeight: 1,
                  letterSpacing: density === 'tablet' ? 0 : '0.6px',
                  color: pc.titleColor,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  flex: 1,
                  minWidth: 0,
                  textAlign: 'left',
                }
              }}
            >
              {variant.label}
            </Typography>
          </Button>
        )
      })}
    </Box>
  )
}