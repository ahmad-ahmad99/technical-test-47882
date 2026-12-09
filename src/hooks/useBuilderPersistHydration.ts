import { useEffect, useState } from 'react'
import { useBuilderStore } from '@/store/useBuilderStore'

/** Loads an explicit "save for later" snapshot once; in-session cart is not auto-persisted. */
export function useBuilderPersistHydration(): boolean {
  const [ready, setReady] = useState(false)
  const applySavedConfiguration = useBuilderStore((s) => s.applySavedConfiguration)

  useEffect(() => {
    applySavedConfiguration()
    setReady(true)
  }, [applySavedConfiguration])

  return ready
}