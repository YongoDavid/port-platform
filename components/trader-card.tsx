import { Award, Users } from 'lucide-react'

interface TraderCardProps {
  name: string
  badge?: string
  followers: number
  returnRate: number
  trades: number
  isVerified?: boolean
}

export function TraderCard({
  name,
  badge,
  followers,
  returnRate,
  trades,
  isVerified,
}: TraderCardProps) {
  return (
    <div className="p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-all hover:shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-semibold">{name}</p>
            {isVerified && <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">✓ Verified</span>}
          </div>
          {badge && <p className="text-xs text-muted-foreground mt-1">{badge}</p>}
        </div>
        <Award className="w-5 h-5 text-primary/60" />
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <p className="text-xs text-muted-foreground">Return Rate</p>
          <p className="text-lg font-bold text-secondary">{returnRate}%</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Trades</p>
          <p className="text-lg font-bold">{trades}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Users className="w-4 h-4" />
        <span>{followers.toLocaleString()} followers</span>
      </div>
    </div>
  )
}
