'use client'

import { useState } from 'react'
import { mockInvestmentPlans } from '@/lib/mock-data'
import { InvestmentPlanCard } from './investment-plan-card'
import { InvestmentModal } from './investment-modal'

export function InvestmentPlansGrid() {
  const [selectedPlan, setSelectedPlan] = useState<(typeof mockInvestmentPlans)[0] | null>(null)

  return (
    <>
      <div className="grid md:grid-cols-3 gap-6">
        {mockInvestmentPlans.map((plan) => (
          <div key={plan.id} onClick={() => setSelectedPlan(plan)} className="cursor-pointer">
            <InvestmentPlanCard {...plan} />
          </div>
        ))}
      </div>
      {selectedPlan && (
        <InvestmentModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
      )}
    </>
  )
}
