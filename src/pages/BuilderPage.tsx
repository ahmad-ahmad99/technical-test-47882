import { Box, Stack, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { lazy, Suspense } from 'react'
import { BuilderAccordion } from '@/components/builder/BuilderAccordion'

const ReviewPanel = lazy(() =>
  import('@/components/review/ReviewPanel').then((module) => ({
    default: module.ReviewPanel,
  })),
)

function ReviewFallback() {
  return (
    <Box
      sx={{
        width: { xs: '100%', lg: '100%' },
        maxWidth: { lg: 399 },
        minHeight: 420,
        borderRadius: '10px',
        bgcolor: (theme) => theme.extended.review.surface,
      }}
    />
  )
}

/** Figma desktop row: 768 + 24 gap + 399 = 1191px content; 124px side padding needs ~1440px viewport. */
const DESKTOP_CONTENT_MAX_PX = 1191
const BUILDER_MAX_PX = 768
const REVIEW_MAX_PX = 399
const COLUMN_GAP_PX = 24

export default function BuilderPage() {
  const theme = useTheme()
  const mobile = theme.extended.builder.mobile
  const tabletPage = theme.extended.builder.tablet

  return (
    <Box
      component="main"
      sx={{
        py: { xs: 0, lg: 5 },
        bgcolor: 'background.default',
        minHeight: '100vh',
        [theme.breakpoints.between('md', 'lg')]: {
          pt: `${tabletPage.pagePaddingYPx}px`,
          pb: `${tabletPage.pagePaddingYPx}px`,
        },
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1440,
          mx: 'auto',
          boxSizing: 'border-box',
          px: { xs: 0, lg: 3, xl: '124px' },
          [theme.breakpoints.between('md', 'lg')]: {
            pl: `${tabletPage.pagePaddingXPx}px`,
            pr: `${tabletPage.pagePaddingXPx}px`,
          },
        }}
      >
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          spacing={{
            xs: 0,
            md: `${tabletPage.pagePaddingYPx}px`,
            lg: `${COLUMN_GAP_PX}px`,
          }}
          alignItems="flex-start"
          sx={{
            width: '100%',
            maxWidth: { lg: DESKTOP_CONTENT_MAX_PX },
            mx: { lg: 'auto' },
            boxSizing: 'border-box',
          }}
        >
          <Box
            sx={{
              width: { xs: '100%', lg: 'auto' },
              flex: { lg: `1 1 0%` },
              maxWidth: { lg: BUILDER_MAX_PX },
              minWidth: { lg: 0 },
            }}
          >
            <Typography
              sx={{
                display: { xs: 'block', md: 'none' },
                px: `${mobile.pagePaddingXPx}px`,
                pt: '20px',
                mb: 2.5,
                fontFamily: theme.extended.fontFamily.gilroyBold,
                fontWeight: 400,
                fontSize: mobile.pageTitleFontSizePx,
                lineHeight: mobile.pageTitleLineHeight,
                letterSpacing: `${mobile.pageTitleLetterSpacingPx}px`,
                textAlign: 'center',
                verticalAlign: 'middle',
                color: theme.extended.review.title,
              }}
            >
              Let&apos;s get started!
            </Typography>
            <BuilderAccordion />
          </Box>
          <Box
            sx={{
              width: { xs: '100%', lg: 'auto' },
              flex: { lg: `0 1 ${REVIEW_MAX_PX}px` },
              maxWidth: { lg: REVIEW_MAX_PX },
              minWidth: { lg: 320 },
              position: { lg: 'sticky' },
              top: { lg: 24 },
            }}
          >
            <Suspense fallback={<ReviewFallback />}>
              <ReviewPanel />
            </Suspense>
          </Box>
        </Stack>
      </Box>
    </Box>
  )
}