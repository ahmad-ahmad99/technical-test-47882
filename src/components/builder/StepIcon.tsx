import { Box } from '@mui/material'
import type { StepIcon as StepIconType } from '@/data/types'
import { ACCORDION_STEP_ICON_RASTER, ACCORDION_STEP_ICON_SIZE } from './stepIconAssets'

interface StepIconProps {
  name: StepIconType
  size?: number
  color?: 'default' | 'muted'
}

export function StepIcon({
  name,
  size = ACCORDION_STEP_ICON_SIZE,
  color = 'default',
}: StepIconProps) {
  const { src, srcSet } = ACCORDION_STEP_ICON_RASTER[name]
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
        ...(color === 'default' ? { filter: 'brightness(0) saturate(100%)' } : {}),
      }}
    />
  )
}