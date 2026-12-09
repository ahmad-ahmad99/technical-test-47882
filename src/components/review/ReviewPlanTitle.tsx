import { Box, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import {
  reviewPlanTitleRowSx,
  reviewPlanTitleTextSx,
} from './reviewLineGrid'
import { CamUnlimitedWyzeBadgeIcon } from './icons/CamUnlimitedWyzeBadgeIcon'

interface ReviewPlanTitleProps {
  name: string
}

function splitPlanName(name: string): { lead: string; accent: string } {
  const space = name.indexOf(' ')
  if (space === -1) return { lead: name, accent: '' }
  return { lead: `${name.slice(0, space)} `, accent: name.slice(space + 1) }
}

export function ReviewPlanTitle({ name }: ReviewPlanTitleProps) {
  const theme = useTheme()
  const plan = theme.extended.review.lineItem.planTitle
  const { lead, accent } = splitPlanName(name)

  return (
    <Box
      className="review-line-title review-line-title--plan"
      sx={{ ...reviewPlanTitleRowSx(theme), gridColumn: '1 / 3' }}
    >
      <CamUnlimitedWyzeBadgeIcon
        width={plan.iconWidthPx}
        height={plan.iconHeightPx}
      />
      <Typography component="span" sx={reviewPlanTitleTextSx(theme)}>
        {lead}
        {accent ? (
          <Box component="span" sx={{ color: plan.accentColor }}>
            {accent}
          </Box>
        ) : null}
      </Typography>
    </Box>
  )
}