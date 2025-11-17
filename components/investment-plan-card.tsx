import { TrendingUp, Users, Clock, AlertCircle } from 'lucide-react'

interface InvestmentPlanCardProps {
  name: string
  description: string
  minInvestment: number
  expectedReturn: string
  duration: string
  riskLevel: 'Low' | 'Medium' | 'High'
  investors: number
}

export function InvestmentPlanCard({
  name,
  description,
  minInvestment,
  expectedReturn,
  duration,
  riskLevel,
  investors,
}: InvestmentPlanCardProps) {
  const riskColors = {
    Low: 'bg-secondary/20 text-secondary border-secondary/40',
    Medium: 'bg-primary/20 text-primary border-primary/40',
    High: 'bg-destructive/20 text-destructive border-destructive/40',
  }

  return (
    <div className="card-gradient p-6 flex flex-col h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
        <TrendingUp className="w-5 h-5 text-primary/60 flex-shrink-0" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6 flex-1">
        <div className="p-3 bg-muted/40 rounded-lg">
          <p className="text-xs text-muted-foreground">Min Investment</p>
          <p className="font-bold mt-1">${minInvestment.toLocaleString()}</p>
        </div>
        <div className="p-3 bg-muted/40 rounded-lg">
          <p className="text-xs text-muted-foreground">Expected Return</p>
          <p className="font-bold text-secondary mt-1">{expectedReturn}</p>
        </div>
        <div className="p-3 bg-muted/40 rounded-lg">
          <p className="text-xs text-muted-foreground">Duration</p>
          <p className="font-bold mt-1">{duration}</p>
        </div>
        <div className={`p-3 rounded-lg border ${riskColors[riskLevel]} text-center`}>
          <p className="text-xs font-semibold">{riskLevel} Risk</p>
        </div>
      </div>

      <div className="space-y-2 mb-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          <span>{investors.toLocaleString()} investors</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>Start earning immediately</span>
        </div>
      </div>

      <button className="w-full py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors">
        Invest Now
      </button>
    </div>
  )
}
