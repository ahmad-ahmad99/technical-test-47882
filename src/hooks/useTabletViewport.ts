import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'

/** Tablet artboard only: 769px–1199px. Desktop lg+ is never tablet. */
export function useTabletViewport() {
  const theme = useTheme()
  return useMediaQuery(theme.breakpoints.between('md', 'lg'), { noSsr: true })
}