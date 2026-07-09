'use client'

import { PageHeader } from '@/components/app-shell'
import { ConsultationCard } from '@/components/consultation-card'
import { PageTransition, Stagger, StaggerItem } from '@/components/page-transition'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { consultations } from '@/mock-data/consultations'
import { getJurisdiction } from '@/mock-data/jurisdictions'
import { useNotifications } from '@/lib/notifications'
import { citizen } from '@/mock-data/notifications'
import {
  ArrowRight,
  Award,
  Bell,
  CheckCircle2,
  MapPin,
  MessageSquareQuote,
  Phone,
  TrendingUp,
} from 'lucide-react'
import Link from 'next/link'

export default function CitizenDashboard() {
  const j = getJurisdiction(citizen.jurisdictionId)
  const { items, unreadCount } = useNotifications()
  const open = consultations.filter((c) => c.status === 'open')
  const recent = consultations
    .filter((c) => c.jurisdictionId === citizen.jurisdictionId || c.status === 'open')
    .slice(0, 3)

  const stats = [
    { icon: CheckCircle2, label: 'Consultations joined', value: citizen.participationCount, tone: 'text-success' },
    { icon: MessageSquareQuote, label: 'Open near you', value: open.length, tone: 'text-primary' },
    { icon: Award, label: 'Civic streak', value: '6 months', tone: 'text-warning-foreground' },
    { icon: TrendingUp, label: 'Ward participation', value: '68%', tone: 'text-primary' },
  ]

  return (
    <PageTransition>
      <PageHeader
        title={`Namaste, ${citizen.pseudonym}`}
        description="Your voice shapes decisions in your jurisdiction. Here is what needs your attention today."
        action={
          <Badge variant="outline" className="gap-1.5 bg-card py-1">
            <MapPin className="size-3.5 text-primary" /> {j?.name}
          </Badge>
        }
      />

      <div className="space-y-8 px-5 py-6 md:px-8">
        {/* Stats */}
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label}>
              <Card className="p-5">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-muted">
                    <s.icon className={`size-5 ${s.tone}`} />
                  </span>
                </div>
                <p className="mt-3 text-2xl font-bold tracking-tight">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Quick actions + notifications */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between p-5 pb-3">
              <h2 className="text-base font-semibold">Consultations open for you</h2>
              <Button
                variant="ghost"
                size="sm"
                render={<Link href="/citizen/consultations">View all <ArrowRight /></Link>}
              />
            </div>
            <div className="grid gap-4 p-5 pt-0 sm:grid-cols-2">
              {open.slice(0, 2).map((c) => (
                <ConsultationCard key={c.id} c={c} />
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between p-5 pb-3">
              <h2 className="text-base font-semibold">Notifications</h2>
              <Badge variant="default">{unreadCount} new</Badge>
            </div>
            <ul className="divide-y divide-border">
              {items.slice(0, 4).map((n) => (
                <li key={n.id}>
                  <Link
                    href="/citizen/notifications"
                    className="flex items-start gap-3 px-5 py-3 transition-colors hover:bg-muted/50"
                  >
                    <span
                      className={`mt-1 size-2 shrink-0 rounded-full ${n.read ? 'bg-border' : 'bg-primary'}`}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{n.title}</span>
                      <span className="block text-xs text-muted-foreground">{n.time}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="p-3">
              <Button
                variant="outline"
                className="w-full"
                render={<Link href="/citizen/notifications"><Bell /> Open notification center</Link>}
              />
            </div>
          </Card>
        </div>

        {/* Quick channels */}
        <Card className="flex flex-col items-start justify-between gap-4 bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold">Prefer to participate by phone?</h2>
            <p className="mt-1 text-sm text-primary-foreground/80">
              No smartphone needed. Try the IVR call flow or reply over SMS — your voice counts
              exactly the same.
            </p>
          </div>
          <Button
            variant="secondary"
            className="shrink-0"
            render={<Link href="/citizen/channels"><Phone /> Try Voice & SMS</Link>}
          />
        </Card>

        {/* Recent */}
        <div>
          <h2 className="mb-4 text-base font-semibold">Recent in your jurisdiction</h2>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((c) => (
              <ConsultationCard key={c.id} c={c} />
            ))}
          </Stagger>
        </div>
      </div>
    </PageTransition>
  )
}
