'use client'

export function YourInvestments() {
  const investments = [
    { plan: 'Growth Fund', amount: 5000, invested: '2024-09-15', value: 5750, return: 15 },
    { plan: 'Balanced Portfolio', amount: 3000, invested: '2024-08-20', value: 3210, return: 7 },
  ]

  return (
    <div className="card-gradient p-6">
      <h2 className="text-xl font-bold mb-4">Your Active Investments</h2>
      <div className="space-y-3">
        {investments.map((inv, idx) => (
          <div key={idx} className="p-4 bg-muted/40 rounded-lg border border-border/50">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-semibold">{inv.plan}</p>
                <p className="text-xs text-muted-foreground">Invested {inv.invested}</p>
              </div>
              <div className="text-right">
                <p className="font-bold">${inv.value.toLocaleString()}</p>
                <p className="text-sm text-secondary">+{inv.return}%</p>
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-secondary h-2 rounded-full" style={{ width: `${inv.return * 3}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
