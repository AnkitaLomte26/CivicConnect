'use client'

import { AppShell, type NavItem } from '@/components/app-shell'
import { useNotifications, NotificationsProvider } from '@/lib/notifications'
import { citizen } from '@/mock-data/notifications'
import { getJurisdiction } from '@/mock-data/jurisdictions'
import {
  Bell,
  LayoutDashboard,
  MessageSquareQuote,
  Phone,
  ScrollText,
  UserRound,
} from 'lucide-react'
import { useMemo, type ReactNode } from 'react'

function CitizenShell({ children }: { children: ReactNode }) {
  const { unreadCount } = useNotifications()
  const j = getJurisdiction(citizen.jurisdictionId)

  const nav: NavItem[] = useMemo(
    () => [
      { href: '/citizen', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/citizen/consultations', label: 'Consultations', icon: MessageSquareQuote },
      {
        href: '/citizen/notifications',
        label: 'Notifications',
        icon: Bell,
        ...(unreadCount > 0 ? { badge: String(unreadCount) } : {}),
      },
      { href: '/citizen/decisions/d-waste-2025', label: 'Decision Letters', icon: ScrollText },
      { href: '/citizen/channels', label: 'Voice & SMS', icon: Phone },
      { href: '/citizen/profile', label: 'My Profile', icon: UserRound },
    ],
    [unreadCount],
  )

  return (
    <AppShell
      nav={nav}
      roleLabel="Citizen"
      personLabel={citizen.pseudonym}
      personSub={j?.name ?? ''}
      accentInitial="BP"
    >
      {children}
    </AppShell>
  )
}

export default function CitizenLayout({ children }: { children: ReactNode }) {
  return (
    <NotificationsProvider>
      <CitizenShell>{children}</CitizenShell>
    </NotificationsProvider>
  )
}
