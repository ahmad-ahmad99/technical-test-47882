import { Box } from '@mui/material'
import { catalog } from '@/data/seed'
import { useBuilderStore } from '@/store/useBuilderStore'
import { BuilderStepPanel } from './BuilderStepPanel'

export function BuilderAccordion() {
  const expandedStepId = useBuilderStore((s) => s.expandedStepId)
  const setExpandedStepId = useBuilderStore((s) => s.setExpandedStepId)

  return (
    <Box component="section" sx={{ width: '100%' }}>
      {catalog.steps.map((step, index) => {
        const previousStep = index > 0 ? catalog.steps[index - 1] : undefined
        const followsExpandedStep = Boolean(previousStep && expandedStepId === previousStep.id)

        return (
          <BuilderStepPanel
            key={step.id}
            step={step}
            isExpanded={expandedStepId === step.id}
            hasStepAbove={index > 0}
            followsExpandedStep={followsExpandedStep}
            onToggle={() => setExpandedStepId(step.id)}
          />
        )
      })}
    </Box>
  )
}