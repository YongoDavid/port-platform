import { MainLayout } from '@/components/main-layout'
import { DashboardHeader } from '@/components/dashboard-header'
import { InvestmentPlansView } from '@/components/investment-plans-view'

export default function InvestmentsPage() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="section-container py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Investment Plans</h1>
            <p className="text-muted-foreground mt-1">Choose a plan that fits your investment goals</p>
          </div>
          <InvestmentPlansView />
        </div>
      </div>
    </MainLayout>
  )
}
