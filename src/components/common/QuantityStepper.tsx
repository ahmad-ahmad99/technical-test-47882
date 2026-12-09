import RemoveIcon from '@mui/icons-material/Remove'
import AddIcon from '@mui/icons-material/Add'
import { IconButton, Stack, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'

interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  onIncrement: () => void
  onDecrement: () => void
  size?: 'compact' | 'small' | 'medium'
  appearance?: 'default' | 'builder' | 'review'
  min?: number
  max?: number
  ariaLabel: string
}

export function QuantityStepper({
  value,
  onIncrement,
  onDecrement,
  size = 'small',
  appearance = 'default',
  min = 0,
  max = 99,
  ariaLabel,
}: QuantityStepperProps) {
  const theme = useTheme()
  const disableMinus = value <= min
  const disablePlus = value >= max

  if (appearance === 'review') {
    const stepper = theme.extended.review.lineItem.stepper
    const btn = stepper.buttonSizePx

    return (
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        aria-label={ariaLabel}
        sx={{
          opacity: 1,
          py: `${stepper.paddingYPx}px`,
          gap: `${stepper.gapPx}px`,
          minWidth: stepper.minWidthPx,
          width: 'fit-content',
          flexShrink: 0,
        }}
      >
        <IconButton
          size="small"
          disabled={disableMinus}
          onClick={onDecrement}
          aria-label={`Decrease ${ariaLabel}`}
          sx={{
            width: btn,
            height: btn,
            borderRadius: `${stepper.buttonRadiusPx}px`,
            bgcolor: stepper.buttonBg,
            color: stepper.valueColor,
            p: 0,
            boxShadow: 'none',
            '&:hover': { bgcolor: stepper.buttonBg, filter: 'brightness(0.98)' },
            '&.Mui-disabled': { opacity: 0.45, bgcolor: stepper.buttonBg },
          }}
        >
          <RemoveIcon sx={{ fontSize: 14 }} />
        </IconButton>
        <Typography
          sx={{
            minWidth: 14,
            textAlign: 'center',
            fontFamily: theme.extended.fontFamily.gilroySemiBold,
            fontWeight: 400,
            fontSize: 14,
            lineHeight: '16px',
            letterSpacing: 0,
            verticalAlign: 'bottom',
            color: stepper.valueColor,
          }}
        >
          {value}
        </Typography>
        <IconButton
          size="small"
          disabled={disablePlus}
          onClick={onIncrement}
          aria-label={`Increase ${ariaLabel}`}
          sx={{
            width: btn,
            height: btn,
            borderRadius: `${stepper.buttonRadiusPx}px`,
            bgcolor: stepper.buttonBg,
            color: stepper.valueColor,
            p: 0,
            boxShadow: 'none',
            '&:hover': { bgcolor: stepper.buttonBg, filter: 'brightness(0.98)' },
            '&.Mui-disabled': { opacity: 0.45, bgcolor: stepper.buttonBg },
          }}
        >
          <AddIcon sx={{ fontSize: 14 }} />
        </IconButton>
      </Stack>
    )
  }

  if (appearance === 'builder') {
    const pc = theme.extended.builder.productCard
    const btn = pc.stepperButtonPx
    const minusActive = !disableMinus

    return (
      <Stack
        direction="row"
        alignItems="center"
        aria-label={ariaLabel}
        sx={{
          gap: `${pc.stepperGapPx}px`,
          py: `${pc.stepperPaddingY}px`,
          borderRadius: `${pc.stepperRadiusPx}px`,
          width: 'fit-content',
        }}
      >
        <IconButton
          size="small"
          disabled={disableMinus}
          onClick={onDecrement}
          aria-label={`Decrease ${ariaLabel}`}
          sx={{
            width: btn,
            height: btn,
            borderRadius: `${pc.stepperRadiusPx}px`,
            border: minusActive ? 'none' : `2px solid ${pc.stepperMinusBorder}`,
            bgcolor: minusActive ? pc.stepperPlusBg : 'transparent',
            color: minusActive ? pc.stepperPlusIcon : pc.stepperMinusIcon,
            p: 0,
            '&:hover': minusActive
              ? { bgcolor: pc.stepperPlusBg, filter: 'brightness(0.97)' }
              : { bgcolor: 'rgba(230, 235, 240, 0.35)' },
            '&.Mui-disabled': {
              opacity: 0.5,
              border: `2px solid ${pc.stepperMinusBorder}`,
              bgcolor: 'transparent',
              color: pc.stepperMinusIcon,
            },
          }}
        >
          <RemoveIcon sx={{ fontSize: 14 }} />
        </IconButton>
        <Typography
          sx={{
            minWidth: 14,
            textAlign: 'center',
            fontFamily: theme.extended.fontFamily.gilroyMedium,
            fontWeight: 400,
            fontSize: 16,
            lineHeight: 1,
            letterSpacing: '0.6px',
            color: theme.extended.builder.productCard.titleColor,
          }}
        >
          {value}
        </Typography>
        <IconButton
          size="small"
          disabled={disablePlus}
          onClick={onIncrement}
          aria-label={`Increase ${ariaLabel}`}
          sx={{
            width: btn,
            height: btn,
            borderRadius: `${pc.stepperRadiusPx}px`,
            bgcolor: pc.stepperPlusBg,
            color: pc.stepperPlusIcon,
            p: 0,
            '&:hover': { bgcolor: pc.stepperPlusBg, filter: 'brightness(0.97)' },
            '&.Mui-disabled': { opacity: 0.5 },
          }}
        >
          <AddIcon sx={{ fontSize: 14 }} />
        </IconButton>
      </Stack>
    )
  }

  const buttonSize = size === 'compact' ? 24 : size === 'small' ? 30 : 34
  const valueWidth = size === 'compact' ? 22 : size === 'small' ? 30 : 38
  const iconSize = size === 'compact' ? 14 : 16

  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={0}
      aria-label={ariaLabel}
      sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: 999,
        bgcolor: theme.extended.builder.stepperSurface,
        width: 'fit-content',
        overflow: 'hidden',
      }}
    >
      <IconButton
        size="small"
        disabled={disableMinus}
        onClick={onDecrement}
        aria-label={`Decrease ${ariaLabel}`}
        sx={{
          width: buttonSize,
          height: buttonSize,
          borderRadius: 0,
          color: 'text.primary',
          bgcolor: 'transparent',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <RemoveIcon sx={{ fontSize: iconSize }} />
      </IconButton>
      <Typography
        variant="subtitle2"
        sx={{
          minWidth: valueWidth,
          textAlign: 'center',
          fontWeight: 700,
          fontSize: size === 'compact' ? 12 : 14,
          color: 'text.primary',
        }}
      >
        {value}
      </Typography>
      <IconButton
        size="small"
        disabled={disablePlus}
        onClick={onIncrement}
        aria-label={`Increase ${ariaLabel}`}
        sx={{
          width: buttonSize,
          height: buttonSize,
          borderRadius: 0,
          color: 'text.primary',
          bgcolor: 'transparent',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <AddIcon sx={{ fontSize: iconSize }} />
      </IconButton>
    </Stack>
  )
}