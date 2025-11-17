import { MainLayout } from '@/components/main-layout'
import { DashboardHeader } from '@/components/dashboard-header'
import { SettingsNav } from '@/components/settings-nav'
import { AccountSettings } from '@/components/account-settings'

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="section-container py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
          </div>
          <div className="grid lg:grid-cols-4 gap-8">
            <SettingsNav />
            <div className="lg:col-span-3">
              <AccountSettings />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
