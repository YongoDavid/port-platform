'use client'

import { mockSignals } from '@/lib/mock-data'
import { AlertCircle, TrendingUp, TrendingDown } from 'lucide-react'

export function AISignals() {
  return (
    <div className="card-gradient p-6">
      <div className="flex items-center gap-2 mb-6">
        <AlertCircle className="w-5 h-5 text-accent" />
        <h2 className="text-xl font-bold">Trading Signals</h2>
      </div>
      <div className="space-y-3">
        {mockSignals.map((signal) => (
          <div key={signal.id} className="p-3 bg-muted/40 rounded-lg border border-border/50">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-semibold">{signal.symbol}</p>
                <p className="text-xs text-muted-foreground">{signal.reason}</p>
              </div>
              <div className="flex items-center gap-1">
                {signal.signal === 'BUY' ? (
                  <TrendingUp className="w-4 h-4 text-secondary" />
                ) : signal.signal === 'SELL' ? (
                  <TrendingDown className="w-4 h-4 text-destructive" />
                ) : (
                  <div className="w-4 h-4 rounded-full bg-muted" />
                )}
                <span className={`text-xs font-semibold px-2 py-1 rounded ${
                  signal.signal === 'BUY' 
                    ? 'bg-secondary/20 text-secondary'
                    : signal.signal === 'SELL'
                    ? 'bg-destructive/20 text-destructive'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {signal.signal}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Target: ${signal.target}</span>
              <span className="text-muted-foreground">{signal.confidence}% confidence</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
