import { NavigationRail } from './navigation-rail'
import { AIChatWidget } from './ai-chat-widget'

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <NavigationRail />
      <main className="flex-1 w-full md:ml-64">
        <div className="md:pt-0 pt-16 px-4 sm:px-6 md:px-8">
          {children}
        </div>
      </main>
      <AIChatWidget />
    </div>
  )
}
