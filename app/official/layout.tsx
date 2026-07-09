'use client'

import { AppShell, type NavItem } from '@/components/app-shell'
import { getJurisdiction } from '@/mock-data/jurisdictions'
import { BarChart3, LayoutDashboard, MessageSquareQuote } from 'lucide-react'
import type { ReactNode } from 'react'

const nav: NavItem[] = [
  { href: '/official', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/official/consultations/c-water-2025', label: 'Review consultation', icon: MessageSquareQuote },
  { href: '/official', label: 'Analytics', icon: BarChart3 },
]

export default function OfficialLayout({ children }: { children: ReactNode }) {
  const j = getJurisdiction('gp-shivpur')
  return (
    <AppShell
      nav={nav}
      roleLabel="Government Official"
      personLabel="Smt. Anjali Deshmukh"
      personSub={j?.name ?? ''}
      accentInitial="AD"
    >
      {children}
    </AppShell>
  )
}
