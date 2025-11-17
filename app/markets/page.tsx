import { MainLayout } from '@/components/main-layout'
import { DashboardHeader } from '@/components/dashboard-header'
import { MarketsHeader } from '@/components/markets-header'
import { MarketsList } from '@/components/markets-list'
import { TopTraders } from '@/components/top-traders'

export default function MarketsPage() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="section-container py-8 space-y-8">
          <MarketsHeader />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <MarketsList />
            </div>
            <TopTraders />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
