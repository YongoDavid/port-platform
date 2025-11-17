interface PortfolioItemProps {
  symbol: string
  name: string
  quantity: number
  currentPrice: number
  purchasePrice: number
  totalValue: number
  allocation: number
}

export function PortfolioItem({
  symbol,
  name,
  quantity,
  currentPrice,
  purchasePrice,
  totalValue,
  allocation,
}: PortfolioItemProps) {
  const gainLoss = (currentPrice - purchasePrice) * quantity
  const gainLossPercent = ((currentPrice - purchasePrice) / purchasePrice) * 100
  const isPositive = gainLoss >= 0

  return (
    <div className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-semibold">{symbol}</p>
          <p className="text-xs text-muted-foreground">{name}</p>
        </div>
        <div className="text-right">
          <p className="font-bold">${totalValue.toLocaleString()}</p>
          <p className={`text-xs ${isPositive ? 'text-secondary' : 'text-destructive'}`}>
            {isPositive ? '+' : ''}{gainLossPercent.toFixed(2)}%
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-xs mb-3">
        <div>
          <p className="text-muted-foreground">Qty</p>
          <p className="font-medium">{quantity}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Current</p>
          <p className="font-medium">${currentPrice.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Avg Cost</p>
          <p className="font-medium">${purchasePrice.toFixed(2)}</p>
        </div>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all"
          style={{ width: `${allocation}%` }}
        />
      </div>
    </div>
  )
}
