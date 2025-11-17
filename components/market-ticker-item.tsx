import { TrendingUp, TrendingDown } from 'lucide-react'

interface MarketTickerItemProps {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume?: string
}

export function MarketTickerItem({
  symbol,
  name,
  price,
  change,
  changePercent,
  volume,
}: MarketTickerItemProps) {
  const isPositive = change >= 0

  return (
    <div className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-semibold">{symbol}</p>
          <p className="text-xs text-muted-foreground">{name}</p>
        </div>
        {isPositive ? (
          <TrendingUp className="w-5 h-5 text-secondary" />
        ) : (
          <TrendingDown className="w-5 h-5 text-destructive" />
        )}
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-xl font-bold">${price.toFixed(2)}</span>
        <span
          className={`text-sm font-medium ${
            isPositive ? 'text-secondary' : 'text-destructive'
          }`}
        >
          {isPositive ? '+' : ''}{changePercent.toFixed(2)}%
        </span>
      </div>
      {volume && (
        <p className="text-xs text-muted-foreground mt-2">Vol: {volume}</p>
      )}
    </div>
  )
}
