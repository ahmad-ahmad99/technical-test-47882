import { createTheme } from '@mui/material/styles'
import { brandPalette, extendedPalette } from './palette'

declare module '@mui/material/styles' {
  interface Theme {
    extended: typeof extendedPalette
  }
  interface ThemeOptions {
    extended?: typeof extendedPalette
  }
}

export const appTheme = createTheme({
  cssVariables: true,
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      /** 769 so `down('md')` matches ≤768px mobile (Figma phone). */
      md: 769,
      lg: 1200,
      xl: 1536,
    },
  },
  palette: brandPalette,
  extended: extendedPalette,
  typography: {
    fontFamily: '"Gilroy-Medium", sans-serif',
    h1: { fontFamily: '"Gilroy-SemiBold", sans-serif', fontWeight: 400 },
    h2: { fontFamily: '"Gilroy-SemiBold", sans-serif', fontWeight: 400 },
    h3: { fontFamily: '"Gilroy-SemiBold", sans-serif', fontWeight: 400 },
    h4: {
      fontFamily: '"Gilroy-SemiBold", sans-serif',
      fontWeight: 400,
      fontSize: '1.5rem',
      lineHeight: 1.25,
    },
    h5: {
      fontFamily: '"Gilroy-SemiBold", sans-serif',
      fontWeight: 400,
      fontSize: '1.25rem',
      lineHeight: 1.3,
    },
    h6: {
      fontFamily: '"Gilroy-SemiBold", sans-serif',
      fontWeight: 400,
      fontSize: '1.125rem',
      lineHeight: 1.35,
    },
    subtitle1: {
      fontFamily: '"Gilroy-SemiBold", sans-serif',
      fontWeight: 400,
      fontSize: '1rem',
    },
    subtitle2: {
      fontFamily: '"Gilroy-SemiBold", sans-serif',
      fontWeight: 400,
      fontSize: '0.875rem',
      letterSpacing: '0.02em',
    },
    body1: {
      fontFamily: '"Gilroy-Medium", sans-serif',
      fontWeight: 400,
      fontSize: '0.9375rem',
      lineHeight: 1.5,
    },
    body2: {
      fontFamily: '"Gilroy-Medium", sans-serif',
      fontWeight: 400,
      fontSize: '0.8125rem',
      lineHeight: 1.45,
    },
    caption: {
      fontFamily: '"Gilroy-Medium", sans-serif',
      fontWeight: 400,
      fontSize: '0.6875rem',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
    },
    button: {
      fontFamily: '"Gilroy-Medium", sans-serif',
      textTransform: 'none',
      fontWeight: 400,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: 'var(--mui-palette-background-default)',
          fontFamily: '"Gilroy-Medium", sans-serif',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        containedPrimary: {
          paddingTop: 14,
          paddingBottom: 14,
          fontSize: '1rem',
        },
        outlinedPrimary: {
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
          },
        },
      },
    },
  },
})