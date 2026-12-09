import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'

interface CheckoutDialogProps {
  open: boolean
  onClose: () => void
}

export function CheckoutDialog({ open, onClose }: CheckoutDialogProps) {
  const theme = useTheme()
  const checkout = theme.extended.review.footer.checkout

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontFamily: theme.extended.fontFamily.gilroySemiBold, pb: 1 }}>
        Ready to check out?
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary">
          This prototype stops at checkout. In production, this button would route to secure payment
          with your configured Wyze security system.
        </Typography>
      </DialogContent>
      <DialogActions
        sx={{
          px: 3,
          pb: 2.5,
          pt: 0,
          flexDirection: 'row',
          flexWrap: 'nowrap',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: 1.5,
          '& > .MuiButton-root': {
            flex: '0 0 auto',
            width: 'auto',
            minWidth: 'unset',
            maxWidth: 'none',
            whiteSpace: 'nowrap',
          },
        }}
      >
        <Button onClick={onClose} color="inherit" sx={{ flexShrink: 0 }}>
          Keep building
        </Button>
        <Button
          onClick={onClose}
          variant="contained"
          disableElevation
          sx={{
            flexShrink: 0,
            borderRadius: `${checkout.radiusPx}px`,
            pt: `${checkout.paddingTopPx}px`,
            pb: `${checkout.paddingBottomPx}px`,
            pl: `${checkout.paddingLeftPx}px`,
            pr: `${checkout.paddingRightPx}px`,
            minHeight: 'unset',
            bgcolor: checkout.bg,
            color: checkout.color,
            fontFamily: theme.extended.fontFamily.ttNormsPro,
            fontWeight: checkout.fontWeight,
            fontSize: checkout.fontSizePx,
            lineHeight: '100%',
            textTransform: 'none',
            '&:hover': { bgcolor: checkout.bg },
          }}
        >
          Got it
        </Button>
      </DialogActions>
    </Dialog>
  )
}