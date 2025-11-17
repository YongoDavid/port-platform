'use client'

import { mockPortfolio } from '@/lib/mock-data'
import { PortfolioItem } from './portfolio-item'
import { MetricCard } from './metric-card'
import { BarChart3 } from 'lucide-react'

export function PortfolioOverview() {
  const { totalBalance, totalInvested, totalGainLoss, totalGainLossPercent, holdings } = mockPortfolio

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <MetricCard
          label="Total Balance"
          value={`$${totalBalance.toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
          variant="highlight"
          icon={<BarChart3 className="w-6 h-6" />}
        />
        <MetricCard
          label="Total Invested"
          value={`$${totalInvested.toLocaleString()}`}
        />
        <MetricCard
          label="Total Gain/Loss"
          value={`$${totalGainLoss.toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
          change={{
            amount: totalGainLoss,
            percentage: totalGainLossPercent,
            isPositive: totalGainLoss >= 0,
          }}
        />
        <MetricCard
          label="Return Rate"
          value={`${totalGainLossPercent.toFixed(2)}%`}
          variant={totalGainLossPercent >= 0 ? 'highlight' : 'default'}
        />
      </div>

      {/* Holdings */}
      <div>
        <h2 className="text-xl font-bold mb-4">Your Holdings</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {holdings.map((holding) => (
            <PortfolioItem key={holding.symbol} {...holding} />
          ))}
        </div>
      </div>
    </div>
  )
}
