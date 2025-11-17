'use client'

import { useState } from 'react'
import { User, Lock, Bell, CreditCard, HelpCircle } from 'lucide-react'

const navItems = [
  { id: 'account', label: 'Account', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'support', label: 'Support', icon: HelpCircle },
]

export function SettingsNav() {
  const [active, setActive] = useState('account')

  return (
    <nav className="space-y-2">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setActive(id)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
            active === id
              ? 'bg-primary text-primary-foreground'
              : 'bg-card border border-border hover:border-primary/50'
          }`}
        >
          <Icon className="w-5 h-5" />
          <span className="font-medium">{label}</span>
        </button>
      ))}
    </nav>
  )
}
