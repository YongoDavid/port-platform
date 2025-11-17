'use client'

import { mockMarkets } from '@/lib/mock-data'
import { MarketTickerItem } from './market-ticker-item'

export function RecentMarkets() {
  return (
    <div className="card-gradient p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Market Overview</h2>
        <a href="/markets" className="text-primary text-sm hover:underline">
          View all
        </a>
      </div>
      <div className="grid gap-3">
        {mockMarkets.slice(0, 6).map((market) => (
          <MarketTickerItem key={market.symbol} {...market} />
        ))}
      </div>
    </div>
  )
}
