import { MainLayout } from '@/components/main-layout'
import { DashboardHeader } from '@/components/dashboard-header'
import { CreditApplicationView } from '@/components/credit-application-view'

export default function CreditPage() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="section-container py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Credit Application</h1>
            <p className="text-muted-foreground mt-1">Get instant credit line approval</p>
          </div>
          <CreditApplicationView />
        </div>
      </div>
    </MainLayout>
  )
}
