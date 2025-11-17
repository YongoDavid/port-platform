'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'

interface CreditApplicationFormProps {
  onSubmit: (data: any) => void
}

export function CreditApplicationForm({ onSubmit }: CreditApplicationFormProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    creditAmount: 5000,
    employmentStatus: 'employed',
    annualIncome: 75000,
    creditScore: 750,
    loanPurpose: 'investment',
    employmentLength: 3,
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
      return
    }
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="card-gradient p-8">
      <div className="mb-8">
        <div className="flex justify-between mb-4">
          <span className={`font-semibold ${step === 1 ? 'text-primary' : 'text-muted-foreground'}`}>
            Loan Details
          </span>
          <span className={`font-semibold ${step === 2 ? 'text-primary' : 'text-muted-foreground'}`}>
            Financial Info
          </span>
        </div>
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${(step / 2) * 100}%` }}
          />
        </div>
      </div>

      {step === 1 ? (
        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium">Credit Amount Needed</label>
            <div className="mt-2 space-y-3">
              <input
                type="range"
                min="1000"
                max="50000"
                step="500"
                value={formData.creditAmount}
                onChange={(e) => handleChange('creditAmount', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">$1,000</span>
                <span className="text-2xl font-bold text-primary">${formData.creditAmount.toLocaleString()}</span>
                <span className="text-muted-foreground text-sm">$50,000</span>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Employment Status</label>
            <select
              value={formData.employmentStatus}
              onChange={(e) => handleChange('employmentStatus', e.target.value)}
              className="w-full mt-2 px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            >
              <option value="employed">Employed</option>
              <option value="self-employed">Self-Employed</option>
              <option value="retired">Retired</option>
              <option value="student">Student</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Loan Purpose</label>
            <select
              value={formData.loanPurpose}
              onChange={(e) => handleChange('loanPurpose', e.target.value)}
              className="w-full mt-2 px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            >
              <option value="investment">Investment</option>
              <option value="consolidation">Debt Consolidation</option>
              <option value="business">Business</option>
              <option value="personal">Personal</option>
            </select>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium">Annual Income</label>
            <input
              type="number"
              value={formData.annualIncome}
              onChange={(e) => handleChange('annualIncome', parseInt(e.target.value))}
              className="w-full mt-2 px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Employment Length (Years)</label>
            <input
              type="number"
              min="0"
              value={formData.employmentLength}
              onChange={(e) => handleChange('employmentLength', parseInt(e.target.value))}
              className="w-full mt-2 px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Credit Score</label>
            <div className="mt-2 space-y-3">
              <input
                type="range"
                min="300"
                max="850"
                step="10"
                value={formData.creditScore}
                onChange={(e) => handleChange('creditScore', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="text-center">
                <span className="text-3xl font-bold text-primary">{formData.creditScore}</span>
                <p className="text-xs text-muted-foreground mt-1">
                  {formData.creditScore >= 750 ? 'Excellent' : formData.creditScore >= 670 ? 'Good' : 'Fair'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-3 mt-8">
        {step === 2 && (
          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex-1 py-3 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold transition-colors"
          >
            Back
          </button>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isLoading ? 'Processing...' : step === 2 ? 'Submit Application' : 'Next'}
          {!isLoading && <ChevronRight className="w-4 h-4" />}
        </button>
      </div>
    </form>
  )
}
