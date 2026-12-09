import { useMemo } from 'react'
import type { BuilderStep } from '@/data/types'
import { catalog } from '@/data/seed'
import { useBuilderStore } from '@/store/useBuilderStore'
import { countSelectedProductsInStep } from '@/utils/catalog'
import { useMobileViewport } from '@/hooks/useMobileViewport'
export const BUILDER_TOTAL_STEPS = catalog.steps.length

export function useBuilderStepPanel(step: BuilderStep) {
  const isMobileViewport = useMobileViewport()
  const quantities = useBuilderStore((s) => s.quantities)
  const setExpandedStepId = useBuilderStore((s) => s.setExpandedStepId)

  const selectedCount = useMemo(
    () => countSelectedProductsInStep(step, quantities),
    [step, quantities],
  )

  const nextStep = catalog.steps.find((item) => item.order === step.order + 1)

  const handleNext = () => {
    if (nextStep) setExpandedStepId(nextStep.id)
  }

  return {
    isMobileViewport,
    selectedCount,
    nextStep,
    handleNext,
    stepOrderLabel: `STEP ${step.order} OF ${BUILDER_TOTAL_STEPS}`,
    nextStepCtaLabel: nextStep ? `Next: ${nextStep.title}` : null,
  }
}