'use client'

import { useState } from 'react'
import { mockMarkets } from '@/lib/mock-data'
import { MarketTickerItem } from './market-ticker-item'
import { TradingModal } from './trading-modal'

export function MarketsList() {
  const [selectedMarket, setSelectedMarket] = useState<(typeof mockMarkets)[0] | null>(null)

  return (
    <>
      <div className="card-gradient p-6">
        <h2 className="text-xl font-bold mb-4">All Markets</h2>
        <div className="grid gap-3">
          {mockMarkets.map((market) => (
            <div key={market.symbol} onClick={() => setSelectedMarket(market)} className="cursor-pointer">
              <MarketTickerItem {...market} />
            </div>
          ))}
        </div>
      </div>
      {selectedMarket && (
        <TradingModal market={selectedMarket} onClose={() => setSelectedMarket(null)} />
      )}
    </>
  )
}
