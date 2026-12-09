import { Box } from '@mui/material'
import type { Theme } from '@mui/material/styles'
import { useTheme } from '@mui/material/styles'
import { useMobileViewport } from '@/hooks/useMobileViewport'
import { useTabletViewport } from '@/hooks/useTabletViewport'
import type { CatalogProduct } from '@/data/types'
import { ProductCard } from './ProductCard'

interface ProductGridProps {
  products: CatalogProduct[]
  stepId?: string
}

const MAX_TABLET_CAMERA_CARDS = 5

function mobileCameraSlideSizeSx(theme: Theme) {
  const slider = theme.extended.builder.mobile.productCard
  const gap = slider.sliderSlideGapPx
  const peek = slider.sliderNextPeekPx
  const single = `calc(100% - ${peek}px)`
  const medium = `min(${slider.sliderMediumMaxSlideWidthPx}px, calc(100% - ${peek}px))`
  const twoUp = `min(${slider.sliderTwoUpMaxSlideWidthPx}px, calc((100% - ${gap}px - ${peek}px) / 2))`
  const mediumUp = slider.sliderSingleSlideMaxViewportPx + 1
  const twoUpFrom = slider.sliderTwoUpMinViewportPx

  const basis = (value: string) => ({
    flex: `0 0 ${value}`,
    width: value,
    minWidth: value,
    maxWidth: value,
  })

  return {
    flexShrink: 0,
    alignSelf: 'stretch',
    display: 'flex',
    flexDirection: 'column',
    scrollSnapAlign: 'start',
    scrollSnapStop: 'always',
    boxSizing: 'border-box',
    ...basis(single),
    [theme.breakpoints.up(mediumUp)]: basis(medium),
    [theme.breakpoints.up(twoUpFrom)]: basis(twoUp),
  }
}

function MobileCameraSlider({ products, stepId }: { products: CatalogProduct[]; stepId: string }) {
  const theme = useTheme()
  const slider = theme.extended.builder.mobile.productCard
  const contentPadPx = theme.extended.builder.mobile.accordion.contentPaddingXPx
  const slideGapPx = slider.sliderSlideGapPx

  return (
    <Box
      sx={{
        boxSizing: 'border-box',
        minWidth: 0,
        width: `calc(100% + ${contentPadPx}px)`,
        maxWidth: `calc(100% + ${contentPadPx}px)`,
        mr: `-${contentPadPx}px`,
      }}
    >
      <Box
        role="list"
        aria-label="Camera products"
        sx={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          alignItems: 'stretch',
          width: '100%',
          minWidth: 0,
          gap: `${slideGapPx}px`,
          overflowX: 'auto',
          overflowY: 'hidden',
          scrollSnapType: 'x mandatory',
          pr: `${contentPadPx}px`,
          WebkitOverflowScrolling: 'touch',
          overscrollBehaviorX: 'contain',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {products.map((product) => (
          <Box
            key={product.id}
            role="listitem"
            sx={(theme) => mobileCameraSlideSizeSx(theme)}
          >
            <ProductCard product={product} stepId={stepId} sliderMobile />
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export function ProductGrid({ products, stepId }: ProductGridProps) {
  const isMobileViewport = useMobileViewport()
  const isTabletViewport = useTabletViewport()
  const isCameraStep = stepId === 'cameras'

  if (isMobileViewport && isCameraStep) {
    return <MobileCameraSlider products={products} stepId={stepId!} />
  }

  const visibleProducts =
    isCameraStep && isTabletViewport ? products.slice(0, MAX_TABLET_CAMERA_CARDS) : products

  return (
    <Box
      sx={(theme) => ({
        width: '100%',
        minWidth: 0,
        boxSizing: 'border-box',
        display: 'grid',
        alignItems: 'stretch',
        ...(isCameraStep
          ? {
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: { xs: '12px', lg: '15px' },
              [theme.breakpoints.between('md', 'lg')]: {
                gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                gap: '10px',
                alignItems: 'stretch',
              },
              [theme.breakpoints.up('lg')]: {
                '& > :last-child:nth-child(odd)': {
                  gridColumn: '1 / -1',
                  justifySelf: 'center',
                  width: 'calc(50% - 7.5px)',
                },
              },
            }
          : {
              gridTemplateColumns: 'minmax(0, 1fr)',
              gap: { xs: '12px', lg: '15px' },
              [theme.breakpoints.between('md', 'lg')]: {
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              },
              [theme.breakpoints.up('lg')]: {
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              },
            }),
      })}
    >
      {visibleProducts.map((product) => (
        <ProductCard key={product.id} product={product} stepId={stepId} />
      ))}
    </Box>
  )
}