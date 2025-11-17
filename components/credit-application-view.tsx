'use client'

import { useState } from 'react'
import { CreditApplicationForm } from './credit-application-form'
import { ApplicationStatus } from './application-status'

type ApplicationStep = 'form' | 'review' | 'approved'

export function CreditApplicationView() {
  const [step, setStep] = useState<ApplicationStep>('form')
  const [applicationData, setApplicationData] = useState(null)

  const handleSubmit = (data: any) => {
    setApplicationData(data)
    setStep('review')
  }

  const handleApprove = () => {
    setStep('approved')
  }

  return (
    <div className="max-w-2xl mx-auto">
      {step === 'form' && <CreditApplicationForm onSubmit={handleSubmit} />}
      {step === 'review' && (
        <ApplicationStatus
          status="review"
          data={applicationData}
          onApprove={handleApprove}
        />
      )}
      {step === 'approved' && <ApplicationStatus status="approved" />}
    </div>
  )
}
