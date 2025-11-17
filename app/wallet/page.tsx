import { MainLayout } from '@/components/main-layout'
import { DashboardHeader } from '@/components/dashboard-header'
import { WalletOverview } from '@/components/wallet-overview'
import { DepositWithdraw } from '@/components/deposit-withdraw'
import { WalletTransactions } from '@/components/wallet-transactions'

export default function WalletPage() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="section-container py-8 space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Wallet</h1>
            <p className="text-muted-foreground mt-1">Manage your funds and view transaction history</p>
          </div>
          <WalletOverview />
          <DepositWithdraw />
          <WalletTransactions />
        </div>
      </div>
    </MainLayout>
  )
}
