'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export function DepositWithdraw() {
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw'>('deposit')
  const [amount, setAmount] = useState(1000)
  const [method, setMethod] = useState('bank')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setAmount(1000)
  }

  const paymentMethods = ['Bank Transfer', 'Debit Card', 'Credit Card', 'Crypto Wallet']
  const fees = activeTab === 'deposit' ? 0 : amount * 0.01

  return (
    <div className="card-gradient p-6">
      <h2 className="text-xl font-bold mb-6">Deposit & Withdraw</h2>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {(['deposit', 'withdraw'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
              activeTab === tab
                ? tab === 'deposit'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'bg-destructive text-destructive-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {tab === 'deposit' ? <Plus className="w-5 h-5" /> : <Minus className="w-5 h-5" />}
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Payment Method</label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-full mt-2 px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
          >
            {paymentMethods.map((m) => (
              <option key={m} value={m.toLowerCase()}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium">Amount</label>
          <input
            type="number"
            min="100"
            max="500000"
            value={amount}
            onChange={(e) => setAmount(Math.max(100, parseInt(e.target.value) || 100))}
            className="w-full mt-2 px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
          />
        </div>

        <div className="p-3 bg-muted/40 rounded-lg border border-border space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Amount</span>
            <span className="font-medium">${amount.toLocaleString()}</span>
          </div>
          {activeTab === 'withdraw' && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fee (1%)</span>
              <span className="font-medium">${fees.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-border pt-2">
            <span className="font-medium">Total</span>
            <span className="font-bold">${(amount + fees).toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'deposit'
              ? 'bg-secondary hover:bg-secondary/90 text-secondary-foreground'
              : 'bg-destructive hover:bg-destructive/90 text-destructive-foreground'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isLoading ? 'Processing...' : `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Now`}
        </button>
      </form>

      <p className="text-xs text-muted-foreground text-center mt-4">
        Transfers are processed within 1-3 business days
      </p>
    </div>
  )
}
