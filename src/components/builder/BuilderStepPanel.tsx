import { Box, Button, Collapse, Stack, Typography } from '@mui/material'
import type { Theme } from '@mui/material/styles'
import { useTheme } from '@mui/material/styles'
import { AccordionCaretIcon } from './AccordionCaretIcon'
import { lazy, Suspense } from 'react'
import type { BuilderStep } from '@/data/types'
import { useBuilderStepPanel } from '@/hooks/useBuilderStepPanel'
import { StepIcon } from './StepIcon'
import { ACCORDION_STEP_ICON_SIZE } from './stepIconAssets'

const ProductGrid = lazy(() =>
  import('./ProductGrid').then((module) => ({ default: module.ProductGrid })),
)

interface BuilderStepPanelProps {
  step: BuilderStep
  isExpanded: boolean
  hasStepAbove: boolean
  followsExpandedStep: boolean
  onToggle: () => void
}

function accordionTitleSx(theme: Theme) {
  const m = theme.extended.builder.mobile.accordion
  return {
    flex: 1,
    fontFamily: theme.extended.fontFamily.gilroySemiBold,
    fontWeight: 400,
    fontSize: { xs: m.titleFontSizePx, md: 22 },
    lineHeight: { xs: '100%', md: 1 },
    letterSpacing: 0,
    color: theme.extended.builder.accordionCollapsedTitle,
  }
}

function selectedCountSx(theme: Theme) {
  const m = theme.extended.builder.mobile.accordion
  return {
    fontFamily: theme.extended.fontFamily.gilroyMedium,
    fontWeight: 400,
    fontSize: { xs: m.selectedCountFontSizePx, md: 14 },
    lineHeight: '16px',
    letterSpacing: 0,
    textAlign: 'center' as const,
    color: theme.extended.builder.accordionSelectedCount,
  }
}

export function BuilderStepPanel({
  step,
  isExpanded,
  hasStepAbove,
  followsExpandedStep,
  onToggle,
}: BuilderStepPanelProps) {
  const theme = useTheme()
  const mobileAccordion = theme.extended.builder.mobile.accordion
  const {
    isMobileViewport,
    selectedCount,
    nextStep,
    handleNext,
    stepOrderLabel,
    nextStepCtaLabel,
  } = useBuilderStepPanel(step)
  const headerIconSize = isMobileViewport ? mobileAccordion.iconSizePx : ACCORDION_STEP_ICON_SIZE

  const horizontalInsetSx = (theme: Theme) => ({
    px: {
      xs: `${theme.extended.builder.mobile.accordion.contentPaddingXPx}px`,
      md: `${theme.extended.builder.accordionOpenPaddingXPx}px`,
    },
  })

  const horizontalInsetPx = (theme: Theme) => ({
    pl: {
      xs: `${theme.extended.builder.mobile.accordion.contentPaddingXPx}px`,
      md: `${theme.extended.builder.accordionOpenPaddingXPx}px`,
    },
    pr: {
      xs: `${theme.extended.builder.mobile.accordion.contentPaddingXPx}px`,
      md: `${theme.extended.builder.accordionOpenPaddingXPx}px`,
    },
  })

  const stepMetaLabel = (trailingGap: number, openPanel = false) => (
    <Typography
      component="span"
      sx={(theme) => {
        const m = theme.extended.builder.mobile.accordion
        return {
          display: 'block',
          ...horizontalInsetPx(theme),
          pb: trailingGap,
          fontFamily: theme.extended.fontFamily.gilroyMedium,
          fontWeight: 400,
          fontSize: { xs: m.stepLabelFontSizePx, md: openPanel ? 12 : 10 },
          lineHeight: '100%',
          letterSpacing: {
            xs: `${m.stepLabelLetterSpacingPx}px`,
            md: '1.6px',
          },
          textTransform: 'uppercase',
          color: theme.extended.builder.accordionStepLabel,
          verticalAlign: 'middle',
        }
      }}
    >
      {stepOrderLabel}
    </Typography>
  )

  const headerTrailing = (expanded: boolean) => (
    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ flexShrink: 0 }}>
      {selectedCount > 0 && (
        <Typography component="span" sx={(theme) => selectedCountSx(theme)}>
          {`${selectedCount} selected`}
        </Typography>
      )}
      <AccordionCaretIcon expanded={expanded} />
    </Stack>
  )

  const headerRow = (expanded: boolean) => (
    <Stack
      direction="row"
      alignItems="center"
      sx={(theme) => ({ gap: `${theme.extended.builder.accordionOpenHeaderIconGapPx}px` })}
    >
      <StepIcon name={step.icon} size={headerIconSize} color="muted" />
      <Typography sx={(theme) => accordionTitleSx(theme)}>{step.title}</Typography>
      {headerTrailing(expanded)}
    </Stack>
  )

  return (
    <Box sx={{ bgcolor: 'background.paper' }}>
      {isExpanded ? (
        <Box
          sx={(theme) => ({
            pt: 0,
            mt: hasStepAbove ? `${theme.extended.builder.accordionGapBeforeOpenPx}px` : 0,
            width: '100%',
            maxWidth: '100%',
            minWidth: 0,
            boxSizing: 'border-box',
          })}
        >
          <Stack
            sx={(theme) => ({
              opacity: 1,
              width: '100%',
              maxWidth: '100%',
              minWidth: 0,
              boxSizing: 'border-box',
              gap: `${theme.extended.builder.accordionOpenGapPx}px`,
              pt: `${theme.extended.builder.accordionOpenPaddingTopPx}px`,
              pb: `${theme.extended.builder.accordionOpenPaddingBottomPx}px`,
              borderRadius: {
                xs: 0,
                md: `${theme.extended.builder.accordionOpenRadiusPx}px`,
              },
              bgcolor: theme.extended.builder.accordionContent,
              overflow: { xs: 'visible', md: 'hidden' },
            })}
          >
            {stepMetaLabel(0, true)}
            <Box
              sx={(theme) => ({
                width: '100%',
                borderTop: '0.5px solid',
                borderColor: theme.extended.builder.accordionRowBorder,
                pt: `${theme.extended.builder.accordionOpenTitlePaddingTopPx}px`,
              })}
            >
              <Stack
                sx={(theme) => ({
                  gap: `${theme.extended.builder.accordionOpenTitlePaddingBottomPx}px`,
                })}
              >
                <Stack
                  component="button"
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={onToggle}
                  sx={(theme) => ({
                    width: '100%',
                    border: 0,
                    cursor: 'pointer',
                    textAlign: 'left',
                    bgcolor: 'transparent',
                    p: 0,
                    ...horizontalInsetSx(theme),
                  })}
                >
                  {headerRow(true)}
                </Stack>

                <Collapse in={isExpanded} timeout="auto" unmountOnExit={false} sx={{ mt: 0 }}>
                  <Box sx={(theme) => ({ ...horizontalInsetSx(theme), pt: 0, minWidth: 0 })}>
                    <Suspense
                      fallback={
                        <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
                          Loading products…
                        </Typography>
                      }
                    >
                      <ProductGrid products={step.products} stepId={step.id} />
                    </Suspense>

                    {nextStep && (
                      <Box sx={{ display: 'flex', justifyContent: 'center', mt: '15px' }}>
                        <Button
                          variant="outlined"
                          color="primary"
                          onClick={handleNext}
                          sx={(theme) => {
                            const cta = theme.extended.builder.nextStepCta
                            return {
                              opacity: 1,
                              width: 'auto',
                              flexShrink: 0,
                              height: `${cta.heightPx}px`,
                              minHeight: `${cta.heightPx}px`,
                              boxSizing: 'border-box',
                              gap: `${cta.gapPx}px`,
                              py: `${cta.paddingYPx}px`,
                              px: `${cta.paddingXPx}px`,
                              borderRadius: `${cta.radiusPx}px`,
                              borderWidth: `${cta.borderWidthPx}px`,
                              borderStyle: 'solid',
                              borderColor: cta.color,
                              color: cta.color,
                              fontFamily: theme.extended.fontFamily.gilroySemiBold,
                              fontWeight: 400,
                              fontSize: cta.fontSizePx,
                              lineHeight: `${cta.lineHeightPx}px`,
                              letterSpacing: 0,
                              textAlign: 'center',
                              verticalAlign: 'middle',
                              bgcolor: 'transparent',
                              '&:hover': {
                                bgcolor: 'transparent',
                                borderWidth: `${cta.borderWidthPx}px`,
                                borderColor: cta.color,
                                color: cta.color,
                              },
                            }
                          }}
                        >
                          {nextStepCtaLabel}
                        </Button>
                      </Box>
                    )}
                  </Box>
                </Collapse>
              </Stack>
            </Box>
          </Stack>
        </Box>
      ) : (
        <Box
          sx={(theme) => ({
            width: '100%',
            maxWidth: '100%',
            minWidth: 0,
            boxSizing: 'border-box',
            pt: followsExpandedStep
              ? `${theme.extended.builder.accordionGapAfterOpenPx}px`
              : hasStepAbove
                ? `${theme.extended.builder.accordionCollapsedPaddingTopPx}px`
                : 0,
          })}
        >
          {stepMetaLabel(0.5)}
          <Box
            sx={(theme) => ({
              borderStyle: 'solid',
              borderWidth: '0.5px 0',
              borderColor: theme.extended.builder.accordionRowBorder,
            })}
          >
            <Stack
              component="button"
              type="button"
              aria-expanded={isExpanded}
              onClick={onToggle}
              sx={(theme) => ({
                width: '100%',
                border: 0,
                cursor: 'pointer',
                textAlign: 'left',
                bgcolor: 'background.paper',
                ...horizontalInsetSx(theme),
                py: 2.25,
              })}
            >
              {headerRow(false)}
            </Stack>
          </Box>
        </Box>
      )}
    </Box>
  )
}