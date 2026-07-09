'use client'

import { PageHeader } from '@/components/app-shell'
import { PageTransition } from '@/components/page-transition'
import { SimulationBadge } from '@/components/simulation-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useNotifications } from '@/lib/notifications'
import type { NotificationType } from '@/lib/types'
import {
  Bell,
  CheckCheck,
  Megaphone,
  ScrollText,
  Users,
} from 'lucide-react'
import Link from 'next/link'

const typeMeta: Record<
  NotificationType,
  { icon: typeof Bell; variant: 'default' | 'success' | 'warning' | 'muted' }
> = {
  invitation: { icon: Megaphone, variant: 'default' },
  reminder: { icon: Bell, variant: 'warning' },
  decision: { icon: ScrollText, variant: 'success' },
  representation: { icon: Users, variant: 'muted' },
}

export default function NotificationsPage() {
  const { items, unreadCount, markAllRead, toggleRead } = useNotifications()

  function getHref(n: (typeof items)[0]) {
    if (n.decisionId) return `/citizen/decisions/${n.decisionId}`
    if (n.consultationId) return `/citizen/consultations/${n.consultationId}`
    return '#'
  }

  return (
    <PageTransition>
      <PageHeader
        title="Notifications"
        description="Invitations, reminders, decisions and representation campaigns for your jurisdiction."
        action={
          <div className="flex items-center gap-2">
            <Badge variant="default">{unreadCount} unread</Badge>
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={markAllRead}>
                <CheckCheck /> Mark all read
              </Button>
            )}
          </div>
        }
      />

      <div className="space-y-4 px-5 py-6 md:px-8">
        <div className="flex justify-end">
          <SimulationBadge label="Simulated notifications" />
        </div>

        <ul className="space-y-3">
          {items.map((n) => {
            const meta = typeMeta[n.type]
            const Icon = meta.icon
            const href = getHref(n)
            return (
              <li key={n.id}>
                <Card
                  className={`transition-colors ${!n.read ? 'border-primary/30 bg-primary/5' : ''}`}
                >
                  <Link
                    href={href}
                    onClick={() => toggleRead(n.id)}
                    className="flex items-start gap-4 p-5"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
                      <Icon className="size-5 text-primary" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className={`text-sm font-semibold ${!n.read ? '' : 'text-muted-foreground'}`}>
                          {n.title}
                        </h3>
                        {!n.read && (
                          <span className="size-2 shrink-0 rounded-full bg-primary" />
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{n.body}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant={meta.variant}>{n.type}</Badge>
                        <span className="text-xs text-muted-foreground">{n.time}</span>
                      </div>
                    </div>
                  </Link>
                </Card>
              </li>
            )
          })}
        </ul>
      </div>
    </PageTransition>
  )
}
