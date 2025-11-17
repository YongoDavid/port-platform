'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

interface TradingModalProps {
  market: {
    symbol: string
    name: string
    price: number
    changePercent: number
  }
  onClose: () => void
}

export function TradingModal({ market, onClose }: TradingModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy')
  const [isLoading, setIsLoading] = useState(false)

  const totalCost = market.price * quantity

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

        <h2 className="text-2xl font-bold mb-2">{market.symbol}</h2>
        <p className="text-muted-foreground mb-6">{market.name}</p>

        <div className="space-y-6">
          <div className="p-4 bg-muted/40 rounded-lg border border-border">
            <p className="text-muted-foreground text-sm">Current Price</p>
            <p className="text-3xl font-bold mt-1">${market.price.toFixed(2)}</p>
            <p className={`text-sm mt-2 ${market.changePercent >= 0 ? 'text-secondary' : 'text-destructive'}`}>
              {market.changePercent >= 0 ? '+' : ''}{market.changePercent.toFixed(2)}%
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Order Type</label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {(['buy', 'sell'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                      orderType === type
                        ? type === 'buy'
                          ? 'bg-secondary text-secondary-foreground'
                          : 'bg-destructive text-destructive-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {type.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Quantity</label>
              <input
                type="number"
                min="1"
                max="10000"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full mt-2 px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              />
            </div>

            <div className="p-3 bg-muted/40 rounded-lg border border-border">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground text-sm">Price per Unit</span>
                <span className="font-medium">${market.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2">
                <span className="text-sm font-medium">Total Cost</span>
                <span className="text-lg font-bold">${totalCost.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                orderType === 'buy'
                  ? 'bg-secondary hover:bg-secondary/90 text-secondary-foreground'
                  : 'bg-destructive hover:bg-destructive/90 text-destructive-foreground'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? 'Processing...' : `${orderType.toUpperCase()} NOW`}
            </button>
          </form>

          <p className="text-xs text-muted-foreground text-center">
            You agree to our trading terms and conditions
          </p>
        </div>
      </div>
    </div>
  )
}
