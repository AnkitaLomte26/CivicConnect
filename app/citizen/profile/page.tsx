'use client'

import { PageHeader } from '@/components/app-shell'
import { PageTransition } from '@/components/page-transition'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { citizen } from '@/mock-data/notifications'
import { getJurisdiction } from '@/mock-data/jurisdictions'
import { MapPin, MessageSquareQuote, ShieldCheck } from 'lucide-react'

export default function ProfilePage() {
  const j = getJurisdiction(citizen.jurisdictionId)

  return (
    <PageTransition>
      <PageHeader
        title="My Profile"
        description="Your civic identity is protected. Only your pseudonym is shown in public deliberation."
      />
      <div className="px-5 py-6 md:px-8">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-full bg-primary/12 text-lg font-semibold text-primary">
              BP
            </span>
            <div>
              <h2 className="text-lg font-semibold">{citizen.pseudonym}</h2>
              <p className="text-sm text-muted-foreground">{j?.name}</p>
            </div>
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Preferred language</dt>
              <dd className="mt-1 text-sm font-medium">{citizen.preferredLanguage}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Preferred channel</dt>
              <dd className="mt-1 text-sm font-medium capitalize">{citizen.preferredChannel}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Consultations joined</dt>
              <dd className="mt-1 text-sm font-medium">{citizen.participationCount}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Member since</dt>
              <dd className="mt-1 text-sm font-medium">{citizen.memberSince}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="outline" className="gap-1">
              <MapPin className="size-3" /> {j?.type}
            </Badge>
            <Badge variant="outline" className="gap-1">
              <MessageSquareQuote className="size-3" /> {citizen.participationCount} participations
            </Badge>
            <Badge variant="muted" className="gap-1">
              <ShieldCheck className="size-3 text-success" /> Identity protected
            </Badge>
          </div>
        </Card>
      </div>
    </PageTransition>
  )
}
