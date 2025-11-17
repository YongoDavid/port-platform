'use client'

import { useState } from 'react'
import { mockTopTraders } from '@/lib/mock-data'
import { TraderCard } from './trader-card'
import { CopyTraderModal } from './copy-trader-modal'

export function TopTraders() {
  const [selectedTrader, setSelectedTrader] = useState<(typeof mockTopTraders)[0] | null>(null)

  return (
    <>
      <div className="card-gradient p-6">
        <h2 className="text-xl font-bold mb-4">Top Traders</h2>
        <div className="space-y-3">
          {mockTopTraders.map((trader, idx) => (
            <div key={idx} onClick={() => setSelectedTrader(trader)} className="cursor-pointer">
              <TraderCard {...trader} />
            </div>
          ))}
        </div>
        <a href="#" className="block mt-4 text-primary text-sm font-medium hover:underline">
          Discover more traders
        </a>
      </div>
      {selectedTrader && (
        <CopyTraderModal trader={selectedTrader} onClose={() => setSelectedTrader(null)} />
      )}
    </>
  )
}
