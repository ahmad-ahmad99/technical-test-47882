import { useCallback, useState } from 'react'
import { useTabletViewport } from '@/hooks/useTabletViewport'
import { useReviewLines } from '@/hooks/useReviewLines'
import { useBuilderStore } from '@/store/useBuilderStore'
import { computeCartTotals } from '@/utils/pricing'

const SAVE_CONFIRMATION_MS = 4000

export function useReviewPanel() {
  const isTabletViewport = useTabletViewport()
  const { grouped, pricingLines, catalogMeta } = useReviewLines()
  const saveForLater = useBuilderStore((s) => s.saveForLater)

  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [saveMessage, setSaveMessage] = useState<string | null>(null)

  const totals = computeCartTotals(pricingLines, catalogMeta.shipping)

  const handleSave = useCallback(() => {
    saveForLater()
    setSaveMessage('Your system has been saved. Come back anytime to pick up where you left off.')
    window.setTimeout(() => setSaveMessage(null), SAVE_CONFIRMATION_MS)
  }, [saveForLater])

  const openCheckout = useCallback(() => setCheckoutOpen(true), [])
  const closeCheckout = useCallback(() => setCheckoutOpen(false), [])

  return {
    isTabletViewport,
    grouped,
    catalogMeta,
    totals,
    checkoutOpen,
    saveMessage,
    openCheckout,
    closeCheckout,
    handleSave,
  }
}