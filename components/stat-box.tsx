interface StatBoxProps {
  title: string
  value: string | number
  subtitle?: string
  color?: 'primary' | 'secondary' | 'accent' | 'destructive'
  icon?: React.ReactNode
}

export function StatBox({
  title,
  value,
  subtitle,
  color = 'primary',
  icon,
}: StatBoxProps) {
  const colorClass =
    {
      primary: 'from-primary/20 to-transparent border-primary/40',
      secondary: 'from-secondary/20 to-transparent border-secondary/40',
      accent: 'from-accent/20 to-transparent border-accent/40',
      destructive: 'from-destructive/20 to-transparent border-destructive/40',
    }[color]

  return (
    <div className={`p-4 rounded-lg bg-gradient-to-br ${colorClass} border flex items-start justify-between`}>
      <div className="flex-1">
        <p className="text-xs text-muted-foreground uppercase tracking-wide">{title}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {icon && <div className="text-2xl opacity-50">{icon}</div>}
    </div>
  )
}
