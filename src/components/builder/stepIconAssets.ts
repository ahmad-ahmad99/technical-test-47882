import type { StepIcon } from '@/data/types'

/** Figma accordion header icon frame (26×26). */
export const ACCORDION_STEP_ICON_SIZE = 26

/** Accordion header sprites (26×26, @2x in srcSet). */
export const ACCORDION_STEP_ICON_RASTER: Record<StepIcon, { src: string; srcSet: string }> = {
  camera: {
    src: '/icons/accordion-raster/accordion-camera.png',
    srcSet:
      '/icons/accordion-raster/accordion-camera.png 1x, /icons/accordion-raster/accordion-camera@2x.png 2x',
  },
  shield: {
    src: '/icons/accordion-raster/accordion-shield.png',
    srcSet:
      '/icons/accordion-raster/accordion-shield.png 1x, /icons/accordion-raster/accordion-shield@2x.png 2x',
  },
  sensor: {
    src: '/icons/accordion-raster/accordion-sensor.png',
    srcSet:
      '/icons/accordion-raster/accordion-sensor.png 1x, /icons/accordion-raster/accordion-sensor@2x.png 2x',
  },
  grid: {
    src: '/icons/accordion-raster/accordion-grid.png',
    srcSet:
      '/icons/accordion-raster/accordion-grid.png 1x, /icons/accordion-raster/accordion-grid@2x.png 2x',
  },
}