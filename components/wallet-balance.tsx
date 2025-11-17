'use client'

import { BarChart3, TrendingUp } from 'lucide-react'

export function WalletBalance() {
  const balance = 24580.5
  const availableBalance = 18500
  const pendingBalance = 6080.5

  return (
    <div className="card-gradient p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-muted-foreground text-sm">Total Balance</p>
          <h2 className="text-4xl font-bold mt-2">${balance.toLocaleString('en-US', { maximumFractionDigits: 2 })}</h2>
        </div>
        <BarChart3 className="w-8 h-8 text-primary/60" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-muted/40 rounded-lg border border-border/50">
          <p className="text-xs text-muted-foreground">Available</p>
          <p className="text-2xl font-bold mt-2">${availableBalance.toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
        </div>
        <div className="p-4 bg-muted/40 rounded-lg border border-border/50">
          <p className="text-xs text-muted-foreground">In Investments</p>
          <p className="text-2xl font-bold mt-2 text-secondary">${pendingBalance.toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-sm">Your portfolio is performing well</p>
            <p className="text-xs text-muted-foreground mt-1">Growing at 11.75% annually based on current holdings</p>
          </div>
        </div>
      </div>
    </div>
  )
}
