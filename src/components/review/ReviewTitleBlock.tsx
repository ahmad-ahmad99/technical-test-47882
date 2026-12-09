import { Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'

export function ReviewTitleBlock() {
  const theme = useTheme()
  const review = theme.extended.review
  const mobileReview = review.mobile

  return (
    <>
      <Typography
        sx={{
          fontFamily: theme.extended.fontFamily.gilroySemiBold,
          fontWeight: 400,
          fontSize: 22,
          lineHeight: '100%',
          letterSpacing: '0.6px',
          verticalAlign: 'middle',
          color: review.title,
        }}
      >
        Your security system
      </Typography>
      <Typography
        sx={{
          fontFamily: theme.extended.fontFamily.gilroyMedium,
          fontWeight: 400,
          fontSize: { xs: mobileReview.descriptionFontSizePx, md: 14 },
          lineHeight: '130%',
          letterSpacing: '0.6px',
          verticalAlign: 'middle',
          color: review.description,
        }}
      >
        Review your personalized protection system designed to keep what matters most safe.
      </Typography>
    </>
  )
}