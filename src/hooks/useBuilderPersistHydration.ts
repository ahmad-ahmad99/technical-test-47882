import { useEffect } from 'react'
import { useBuilderStore } from '@/store/useBuilderStore'

const HYDRATION_FALLBACK_MS = 250

/** Ensures persisted Zustand state finishes loading before rendering the builder. */
export function useBuilderPersistHydration(): boolean {
  const hasHydrated = useBuilderStore((s) => s.hasHydrated)
  const setHydrated = useBuilderStore((s) => s.setHydrated)

  useEffect(() => {
    const markHydrated = () => setHydrated(true)

    if (useBuilderStore.persist.hasHydrated()) {
      markHydrated()
      return
    }

    const unsub = useBuilderStore.persist.onFinishHydration(markHydrated)
    const timeoutId = window.setTimeout(markHydrated, HYDRATION_FALLBACK_MS)

    return () => {
      window.clearTimeout(timeoutId)
      unsub()
    }
  }, [setHydrated])

  return hasHydrated
}