import { Box } from '@mui/material'

export const ACCORDION_CARET_SIZE = 12

const CARET_SRC = {
  collapsed: {
    src: '/icons/accordion-raster/accordion-caret-down.png',
    srcSet:
      '/icons/accordion-raster/accordion-caret-down.png 1x, /icons/accordion-raster/accordion-caret-down@2x.png 2x',
  },
  expanded: {
    src: '/icons/accordion-raster/accordion-caret-up.png',
    srcSet:
      '/icons/accordion-raster/accordion-caret-up.png 1x, /icons/accordion-raster/accordion-caret-up@2x.png 2x',
  },
} as const

interface AccordionCaretIconProps {
  expanded: boolean
  size?: number
}

export function AccordionCaretIcon({ expanded, size = ACCORDION_CARET_SIZE }: AccordionCaretIconProps) {
  const { src, srcSet } = expanded ? CARET_SRC.expanded : CARET_SRC.collapsed
  const px = `${size}px`

  return (
    <Box
      component="img"
      src={src}
      srcSet={srcSet}
      alt=""
      aria-hidden
      width={size}
      height={size}
      sx={{
        display: 'block',
        flexShrink: 0,
        width: px,
        height: px,
        minWidth: px,
        minHeight: px,
        maxWidth: px,
        maxHeight: px,
        objectFit: 'contain',
      }}
    />
  )
}