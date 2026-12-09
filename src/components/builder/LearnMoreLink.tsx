import { Box, Link } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'

interface LearnMoreLinkProps {
  href: string
  sx: SxProps<Theme>
}

export function LearnMoreLink({ href, sx }: LearnMoreLinkProps) {
  return (
    <Box component="span" sx={{ whiteSpace: 'nowrap', display: 'inline-block' }}>
      {' '}
      <Link href={href} underline="none" onClick={(event) => event.stopPropagation()} sx={sx}>
        Learn More
      </Link>
    </Box>
  )
}