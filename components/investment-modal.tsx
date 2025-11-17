'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

interface InvestmentModalProps {
  plan: {
    name: string
    description: string
    minInvestment: number
    expectedReturn: string
    duration: string
    riskLevel: string
    investors: number
  }
  onClose: () => void
}

export function InvestmentModal({ plan, onClose }: InvestmentModalProps) {
  const [amount, setAmount] = useState(plan.minInvestment)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-lg p-6 max-w-md w-full">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-muted rounded transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
        <p className="text-muted-foreground mb-6">{plan.description}</p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-xs text-muted-foreground">Return</p>
            <p className="font-bold text-secondary mt-1">{plan.expectedReturn}</p>
          </div>
          <div className="p-3 bg-muted/40 rounded-lg">
            <p className="text-xs text-muted-foreground">Duration</p>
            <p className="font-bold mt-1">{plan.duration}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Investment Amount</label>
            <input
              type="number"
              min={plan.minInvestment}
              value={amount}
              onChange={(e) => setAmount(Math.max(plan.minInvestment, parseInt(e.target.value) || plan.minInvestment))}
              className="w-full mt-2 px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Min: ${plan.minInvestment.toLocaleString()}
            </p>
          </div>

          <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Investment</span>
              <span className="font-medium">${amount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-primary/20">
              <span className="text-muted-foreground">Estimated Return</span>
              <span className="font-bold text-secondary">${Math.round(amount * 0.20).toLocaleString()}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Processing...' : 'Invest Now'}
          </button>
        </form>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Your investment is secure and insured
        </p>
      </div>
    </div>
  )
}
