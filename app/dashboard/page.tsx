import { MainLayout } from '@/components/main-layout'
import { DashboardHeader } from '@/components/dashboard-header'
import { PortfolioOverview } from '@/components/portfolio-overview'
import { RecentMarkets } from '@/components/recent-markets'
import { AISignals } from '@/components/ai-signals'
import { RecentTransactions } from '@/components/recent-transactions'

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="section-container py-8 space-y-8">
          <PortfolioOverview />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <RecentMarkets />
            </div>
            <AISignals />
          </div>
          <RecentTransactions />
        </div>
      </div>
    </MainLayout>
  )
}
