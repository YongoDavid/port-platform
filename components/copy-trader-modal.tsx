'use client'

import { useState } from 'react'
import { X, Copy } from 'lucide-react'

interface CopyTraderModalProps {
  trader: {
    name: string
    badge?: string
    followers: number
    returnRate: number
    trades: number
  }
  onClose: () => void
}

export function CopyTraderModal({ trader, onClose }: CopyTraderModalProps) {
  const [allocation, setAllocation] = useState(1000)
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

        <div className="flex items-start gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
            <Copy className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{trader.name}</h2>
            {trader.badge && <p className="text-sm text-muted-foreground">{trader.badge}</p>}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="p-3 bg-muted/40 rounded-lg text-center">
            <p className="text-xs text-muted-foreground">Return</p>
            <p className="text-lg font-bold text-secondary mt-1">{trader.returnRate}%</p>
          </div>
          <div className="p-3 bg-muted/40 rounded-lg text-center">
            <p className="text-xs text-muted-foreground">Trades</p>
            <p className="text-lg font-bold mt-1">{trader.trades}</p>
          </div>
          <div className="p-3 bg-muted/40 rounded-lg text-center">
            <p className="text-xs text-muted-foreground">Followers</p>
            <p className="text-lg font-bold mt-1">{(trader.followers / 1000).toFixed(1)}K</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Investment Amount</label>
            <div className="mt-2 space-y-3">
              <input
                type="number"
                min="100"
                max="100000"
                value={allocation}
                onChange={(e) => setAllocation(Math.max(100, parseInt(e.target.value) || 100))}
                className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              />
              <input
                type="range"
                min="100"
                max="100000"
                step="100"
                value={allocation}
                onChange={(e) => setAllocation(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>$100</span>
                <span>$100,000</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg">
            <p className="text-sm text-foreground">
              You'll allocate <span className="font-bold">${allocation.toLocaleString()}</span> to copy this trader's positions
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Starting to Copy...' : 'Copy Trader'}
          </button>
        </form>

        <p className="text-xs text-muted-foreground text-center mt-4">
          You can manage or stop copying anytime
        </p>
      </div>
    </div>
  )
}
