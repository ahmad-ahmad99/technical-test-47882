import { Box, CircularProgress } from '@mui/material'
import { lazy, Suspense } from 'react'
import { useBuilderPersistHydration } from '@/hooks/useBuilderPersistHydration'

const BuilderPage = lazy(() => import('@/pages/BuilderPage'))

function LoadingShell({ label }: { label: string }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
      }}
    >
      <CircularProgress color="primary" aria-label={label} />
    </Box>
  )
}

export default function App() {
  const hasHydrated = useBuilderPersistHydration()

  if (!hasHydrated) {
    return <LoadingShell label="Loading saved configuration" />
  }

  return (
    <Suspense fallback={<LoadingShell label="Loading builder" />}>
      <BuilderPage />
    </Suspense>
  )
}