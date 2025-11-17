import { CreditCard, ArrowDownUp } from 'lucide-react'
import { StatBox } from './stat-box'

export function WalletOverview() {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <StatBox
        title="Available Balance"
        value="$24,580.50"
        color="primary"
        icon={<CreditCard />}
      />
      <StatBox
        title="Pending Transfers"
        value="$5,000.00"
        color="accent"
        icon={<ArrowDownUp />}
      />
      <StatBox
        title="Total Earned"
        value="$2,580.50"
        color="secondary"
        subtitle="This month"
      />
    </div>
  )
}
