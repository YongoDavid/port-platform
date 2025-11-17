interface MetricCardProps {
  label: string
  value: string | number
  change?: { amount: number; percentage: number; isPositive: boolean }
  icon?: React.ReactNode
  variant?: 'default' | 'highlight'
}

export function MetricCard({
  label,
  value,
  change,
  icon,
  variant = 'default',
}: MetricCardProps) {
  return (
    <div
      className={`p-6 rounded-lg border transition-all hover:border-primary/50 ${
        variant === 'highlight'
          ? 'bg-gradient-to-br from-primary/20 to-transparent border-primary/40'
          : 'bg-card border-border'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {change && (
            <div
              className={`text-sm mt-2 flex items-center gap-1 ${
                change.isPositive ? 'text-secondary' : 'text-destructive'
              }`}
            >
              <span>{change.isPositive ? '+' : '-'}</span>
              <span>${change.amount.toLocaleString()}</span>
              <span>({change.percentage}%)</span>
            </div>
          )}
        </div>
        {icon && <div className="text-primary/60">{icon}</div>}
      </div>
    </div>
  )
}
