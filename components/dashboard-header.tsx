import { Bell, Settings, User } from 'lucide-react'

export function DashboardHeader() {
  return (
    <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30">
      <div className="section-container py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, Prince</h1>
          <p className="text-sm text-muted-foreground">Here's your portfolio overview</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors" aria-label="Notifications">
            <Bell className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors" aria-label="Settings">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>
    </div>
  )
}
