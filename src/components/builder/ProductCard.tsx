import { Box, Chip, Stack, Typography } from '@mui/material'
import { memo } from 'react'
import type { CatalogProduct } from '@/data/types'
import { useProductCard } from '@/hooks/useProductCard'
import { PriceDisplay } from '@/components/common/PriceDisplay'
import { QuantityStepper } from '@/components/common/QuantityStepper'
import { LearnMoreLink } from './LearnMoreLink'
import { learnMoreLinkSx, productCardBadgeChipSx } from './productCardStyles'
import { VariantSelector } from './VariantSelector'

interface ProductCardProps {
  product: CatalogProduct
  stepId?: string
  /** Force horizontal builder card (image left). Tablet cameras use vertical compact unless overridden. */
  layout?: 'horizontal' | 'compact'
  /** Mobile camera slider: tighter horizontal card so variants fit one full-width slide */
  sliderMobile?: boolean
}

function ProductCardComponent({ product, stepId, layout, sliderMobile = false }: ProductCardProps) {
  const {
    isTabletCameraCard,
    activeVariantId,
    image,
    quantity,
    isSelected,
    hasVariants,
    isPlan,
    variantWrap,
    handlers: {
      onVariantSelect,
      onQuantityChange,
      onDecrement,
      onIncrement,
      onPlanSelect,
      onPlanKeyDown,
    },
  } = useProductCard({ product, stepId, layout, sliderMobile })

  const priceBlock = (
    <PriceDisplay
      compareAt={product.compareAtPrice > product.price ? product.compareAtPrice : undefined}
      price={product.price}
      suffix={product.priceSuffix}
      isFree={product.isFree}
      emphasize="builder"
    />
  )

  const stepperBlock = !isPlan ? (
    <QuantityStepper
      ariaLabel={product.name}
      value={quantity}
      onChange={onQuantityChange}
      onDecrement={onDecrement}
      onIncrement={onIncrement}
      appearance="builder"
    />
  ) : null

  if (sliderMobile) {
    const mobileActionRow = (
      <Stack
        direction="row"
        alignItems="center"
        justifyContent={isPlan ? 'flex-end' : 'space-between'}
        spacing={1}
        sx={{
          width: '100%',
          flexShrink: 0,
          minWidth: 0,
        }}
      >
        {stepperBlock}
        <Box sx={{ flexShrink: 0 }}>{priceBlock}</Box>
      </Stack>
    )

    return (
      <Box
        sx={(theme) => {
          const pc = theme.extended.builder.productCard
          const mob = theme.extended.builder.mobile.productCard
          return {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            gap: `${mob.sliderStackSectionGapPx}px`,
            width: '100%',
            maxWidth: '100%',
            boxSizing: 'border-box',
            bgcolor: 'background.paper',
            borderRadius: `${pc.radiusPx}px`,
            borderStyle: 'solid',
            borderWidth: 2,
            borderColor: isSelected ? pc.borderSelected : pc.borderIdle,
            p: `${mob.sliderStackPaddingPx}px`,
            height: '100%',
            flex: 1,
            minWidth: 0,
            overflow: 'hidden',
          }
        }}
      >
        <Box
          sx={(theme) => ({
            flexShrink: 0,
            width: '100%',
            height: theme.extended.builder.mobile.productCard.sliderStackBadgeSlotHeightPx,
            minHeight: theme.extended.builder.mobile.productCard.sliderStackBadgeSlotHeightPx,
            display: 'flex',
            alignItems: 'flex-start',
          })}
        >
          {product.badge ? (
            <Chip
              label={product.badge}
              size="small"
              sx={(theme) => productCardBadgeChipSx(theme)}
            />
          ) : null}
        </Box>
        <Box
          sx={(theme) => ({
            width: '100%',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: theme.extended.builder.mobile.productCard.sliderStackImageBlockHeightPx,
            minHeight: theme.extended.builder.mobile.productCard.sliderStackImageBlockHeightPx,
          })}
        >
          <Box
            component="img"
            key={image}
            src={image}
            alt=""
            sx={(theme) => ({
              width: theme.extended.builder.mobile.productCard.sliderStackImagePx,
              height: theme.extended.builder.mobile.productCard.sliderStackImagePx,
              objectFit: 'contain',
              display: 'block',
            })}
          />
        </Box>
        <Stack
          sx={(theme) => ({
            flexShrink: 0,
            width: '100%',
            gap: `${theme.extended.builder.mobile.productCard.sliderStackTextGapPx}px`,
          })}
        >
          <Typography
            sx={(theme) => {
              const mob = theme.extended.builder.mobile.productCard
              const pc = theme.extended.builder.productCard
              return {
                m: 0,
                fontFamily: theme.extended.fontFamily.gilroySemiBold,
                fontWeight: 400,
                fontSize: mob.titleFontSizePx,
                lineHeight: 1.15,
                letterSpacing: '0.6px',
                color: pc.titleColor,
              }
            }}
          >
            {product.name}
          </Typography>
          <Typography
            sx={(theme) => {
              const mob = theme.extended.builder.mobile.productCard
              const pc = theme.extended.builder.productCard
              return {
                m: 0,
                fontFamily: theme.extended.fontFamily.gilroyMedium,
                fontWeight: 400,
                fontSize: mob.sliderStackBodyFontSizePx,
                lineHeight: 1.35,
                letterSpacing: '0.6px',
                color: pc.descriptionColor,
              }
            }}
          >
            {product.description}
            {product.learnMoreUrl && (
              <LearnMoreLink
                href={product.learnMoreUrl}
                sx={(theme) =>
                  learnMoreLinkSx(
                    theme.extended.builder.mobile.productCard.sliderStackBodyFontSizePx,
                    theme.extended.builder.productCard.learnMoreColor,
                  )
                }
              />
            )}
          </Typography>
        </Stack>
        <Box
          sx={(theme) => ({
            flexShrink: 0,
            width: '100%',
            minHeight: theme.extended.builder.mobile.productCard.sliderStackVariantMinHeightPx,
            display: 'flex',
            alignItems: 'flex-start',
          })}
        >
          {hasVariants ? (
            <VariantSelector
              variants={product.variants!}
              activeVariantId={activeVariantId!}
              productImage={product.image}
              onSelect={onVariantSelect}
              wrap
            />
          ) : null}
        </Box>
        <Box aria-hidden sx={{ flex: '1 1 0', minHeight: 0 }} />
        <Box
          sx={(theme) => ({
            flexShrink: 0,
            width: '100%',
            minHeight: theme.extended.builder.mobile.productCard.sliderStackActionBlockMinHeightPx,
            display: 'flex',
            alignItems: 'center',
            mt: 'auto',
          })}
        >
          {mobileActionRow}
        </Box>
      </Box>
    )
  }

  if (isTabletCameraCard) {
    const tabletActionRow = (
      <Stack
        direction="row"
        alignItems="center"
        justifyContent={isPlan ? 'flex-end' : 'space-between'}
        sx={{ width: '100%', minWidth: 0, flexShrink: 0, gap: '4px' }}
      >
        {!isPlan && <Box sx={{ flexShrink: 0 }}>{stepperBlock}</Box>}
        <Box sx={{ flexShrink: 0, maxWidth: '100%' }}>{priceBlock}</Box>
      </Stack>
    )

    return (
      <Box
        role={isPlan ? 'button' : undefined}
        tabIndex={isPlan ? 0 : undefined}
        aria-pressed={isPlan ? isSelected : undefined}
        onClick={isPlan ? onPlanSelect : undefined}
        onKeyDown={isPlan ? onPlanKeyDown : undefined}
        sx={(theme) => {
          const pc = theme.extended.builder.productCard
          return {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            gap: `${pc.tabletGapPx}px`,
            opacity: 1,
            width: '100%',
            maxWidth: '100%',
            minWidth: 0,
            overflow: 'hidden',
            bgcolor: 'background.paper',
            borderRadius: `${pc.radiusPx}px`,
            borderStyle: 'solid',
            borderWidth: 2,
            borderColor: isSelected ? pc.borderSelected : pc.borderIdle,
            p: `${pc.tabletPaddingPx}px`,
            height: '100%',
            boxSizing: 'border-box',
            ...(isPlan && { cursor: 'pointer', textAlign: 'left' }),
          }
        }}
      >
        <Box
          sx={(theme) => ({
            flexShrink: 0,
            width: '100%',
            height: theme.extended.builder.productCard.tabletBadgeSlotHeightPx,
            minHeight: theme.extended.builder.productCard.tabletBadgeSlotHeightPx,
            display: 'flex',
            alignItems: 'flex-start',
          })}
        >
          {product.badge ? (
            <Chip
              label={product.badge}
              size="small"
              sx={(theme) => productCardBadgeChipSx(theme)}
            />
          ) : null}
        </Box>
        <Box
          sx={(theme) => ({
            width: '100%',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: theme.extended.builder.productCard.tabletImageBlockHeightPx,
            minHeight: theme.extended.builder.productCard.tabletImageBlockHeightPx,
          })}
        >
          <Box
            component="img"
            key={image}
            src={image}
            alt=""
            sx={(theme) => {
              const pc = theme.extended.builder.productCard
              return {
                width: pc.tabletImageSizePx,
                height: pc.tabletImageSizePx,
                objectFit: 'contain',
                display: 'block',
              }
            }}
          />
        </Box>
        <Stack
          sx={(theme) => ({
            flexShrink: 0,
            width: '100%',
            gap: `${theme.extended.builder.productCard.tabletTextGapPx}px`,
          })}
        >
          <Typography
            sx={(theme) => {
              const pc = theme.extended.builder.productCard
              return {
                m: 0,
                fontFamily: theme.extended.fontFamily.gilroySemiBold,
                fontWeight: 400,
                fontSize: pc.tabletTitleFontSizePx,
                lineHeight: 1.2,
                letterSpacing: '0.02em',
                color: pc.titleColor,
              }
            }}
          >
            {product.name}
          </Typography>
          <Typography
            sx={(theme) => {
              const pc = theme.extended.builder.productCard
              return {
                m: 0,
                fontFamily: theme.extended.fontFamily.gilroyMedium,
                fontWeight: 400,
                fontSize: pc.tabletBodyFontSizePx,
                lineHeight: 1.35,
                letterSpacing: '0.02em',
                color: pc.descriptionColor,
              }
            }}
          >
            {product.description}
            {product.learnMoreUrl && (
              <LearnMoreLink
                href={product.learnMoreUrl}
                sx={(theme) =>
                  learnMoreLinkSx(
                    theme.extended.builder.productCard.tabletBodyFontSizePx,
                    theme.extended.builder.productCard.learnMoreColor,
                  )
                }
              />
            )}
          </Typography>
        </Stack>
        <Box
          sx={(theme) => ({
            flexShrink: 0,
            width: '100%',
            minHeight: theme.extended.builder.productCard.tabletVariantZoneMinHeightPx,
            display: 'flex',
            alignItems: 'flex-start',
          })}
        >
          {hasVariants ? (
            <VariantSelector
              variants={product.variants!}
              activeVariantId={activeVariantId!}
              productImage={product.image}
              onSelect={onVariantSelect}
              wrap
              density="tablet"
            />
          ) : null}
        </Box>
        <Box aria-hidden sx={{ flex: '1 1 0', minHeight: 0 }} />
        <Box
          sx={(theme) => ({
            flexShrink: 0,
            width: '100%',
            minHeight: theme.extended.builder.productCard.tabletActionBlockHeightPx,
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            mt: 'auto',
          })}
        >
          {tabletActionRow}
        </Box>
      </Box>
    )
  }

  return (
    <Box
      role={isPlan ? 'button' : undefined}
      tabIndex={isPlan ? 0 : undefined}
      aria-pressed={isPlan ? isSelected : undefined}
      onClick={isPlan ? onPlanSelect : undefined}
      onKeyDown={isPlan ? onPlanKeyDown : undefined}
      sx={(theme) => {
        const pc = theme.extended.builder.productCard
        return {
          display: 'flex',
          flexDirection: 'row',
          gap: `${pc.gapPx}px`,
          alignItems: 'stretch',
          opacity: 1,
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
          overflow: 'hidden',
          bgcolor: 'background.paper',
          borderRadius: `${pc.radiusPx}px`,
          borderStyle: 'solid',
          borderWidth: isSelected ? 2 : 0,
          borderColor: isSelected ? pc.borderSelected : 'transparent',
          p: `${pc.paddingPx}px`,
          minHeight: '100%',
          ...(isPlan && {
            cursor: 'pointer',
            textAlign: 'left',
          }),
        }
      }}
    >
      <Stack
        flexShrink={0}
        alignItems="center"
        justifyContent="center"
        sx={(theme) => {
          const pc = theme.extended.builder.productCard
          return {
            position: 'relative',
            alignSelf: 'stretch',
            width: pc.imageColumnPx,
            minWidth: pc.imageColumnPx,
            flexShrink: 0,
            minHeight: pc.imageSizePx,
          }
        }}
      >
        {product.badge && (
          <Chip
            label={product.badge}
            size="small"
            sx={(theme) => {
              const pc = theme.extended.builder.productCard
              return {
                ...productCardBadgeChipSx(theme),
                position: 'absolute',
                top: 0,
                left: 0,
                zIndex: 1,
                display: 'inline-flex',
                minHeight: `${pc.badgeHeightPx}px`,
                p: 0,
                gap: `${pc.badgeGapPx}px`,
                alignItems: 'center',
                boxSizing: 'border-box',
                opacity: 1,
                '& .MuiChip-label': {
                  ...productCardBadgeChipSx(theme)['& .MuiChip-label'],
                  display: 'flex',
                  alignItems: 'center',
                  height: '100%',
                  fontWeight: 400,
                  fontSize: 12,
                  lineHeight: '100%',
                  letterSpacing: 0,
                  textAlign: 'center',
                },
              }
            }}
          />
        )}
        <Box
          component="img"
          key={image}
          src={image}
          alt=""
          sx={(theme) => {
            const pc = theme.extended.builder.productCard
            return {
              width: pc.imageSizePx,
              height: pc.imageSizePx,
              objectFit: 'contain',
              flexShrink: 0,
            }
          }}
        />
      </Stack>

      <Stack
        sx={(theme) => {
          const pc = theme.extended.builder.productCard
          return {
            flex: 1,
            minWidth: 0,
            width: '100%',
            maxWidth: { xs: '100%', md: '100%', lg: pc.contentMaxWidthPx },
            justifyContent: hasVariants ? 'flex-start' : 'center',
            gap: `${pc.contentTextGapPx}px`,
          }
        }}
      >
        <Typography
          sx={(theme) => {
            const pc = theme.extended.builder.productCard
            return {
              m: 0,
              fontFamily: theme.extended.fontFamily.gilroySemiBold,
              fontWeight: 400,
              fontSize: 16,
              lineHeight: 1,
              letterSpacing: '0.6px',
              color: pc.titleColor,
              mb: `${pc.titleSpacingBelowPx - pc.contentTextGapPx}px`,
            }
          }}
        >
          {product.name}
        </Typography>
        <Typography
          sx={(theme) => {
            const pc = theme.extended.builder.productCard
            return {
              fontFamily: theme.extended.fontFamily.gilroyMedium,
              fontWeight: 400,
              fontSize: 12,
              lineHeight: 1.3,
              letterSpacing: '0.6px',
              color: pc.descriptionColor,
            }
          }}
        >
          {product.description}
          {product.learnMoreUrl && (
            <LearnMoreLink
              href={product.learnMoreUrl}
              sx={(theme) => ({
                ...learnMoreLinkSx(12, theme.extended.builder.productCard.learnMoreColor),
                fontFamily: theme.extended.fontFamily.gilroyMedium,
                fontWeight: 400,
                letterSpacing: '0.6px',
                verticalAlign: 'middle',
                textDecorationStyle: 'solid',
                textUnderlineOffset: '1.5px',
                textDecorationThickness: 'from-font',
                textDecorationSkipInk: 'auto',
                cursor: 'pointer',
              })}
            />
          )}
        </Typography>

        {hasVariants ? (
          <Stack
            sx={(theme) => {
              const pc = theme.extended.builder.productCard
              return {
                flex: 1,
                width: '100%',
                justifyContent: 'flex-end',
                gap: `${pc.contentBlockGapPx}px`,
                pt: 0.5,
              }
            }}
          >
            <VariantSelector
              variants={product.variants!}
              activeVariantId={activeVariantId!}
              productImage={product.image}
              onSelect={onVariantSelect}
              wrap={variantWrap}
            />
            <Stack
              direction="row"
              alignItems="center"
              justifyContent={isPlan ? 'flex-end' : 'space-between'}
              spacing={1}
              sx={(theme) => ({
                width: '100%',
                pt: `${theme.extended.builder.productCard.contentBlockGapPx}px`,
              })}
            >
              {stepperBlock}
              {priceBlock}
            </Stack>
          </Stack>
        ) : (
          <Stack
            direction="row"
            alignItems="center"
            justifyContent={isPlan ? 'flex-end' : 'space-between'}
            spacing={1}
            sx={(theme) => ({
              width: '100%',
              pt: `${theme.extended.builder.productCard.contentBlockGapPx}px`,
            })}
          >
            {stepperBlock}
            {priceBlock}
          </Stack>
        )}
      </Stack>
    </Box>
  )
}

export const ProductCard = memo(ProductCardComponent)