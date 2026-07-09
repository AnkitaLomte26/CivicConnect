'use client'

import { StaggerItem } from '@/components/page-transition'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { getJurisdiction } from '@/mock-data/jurisdictions'
import { daysLeft, formatDate, pct, statusMeta } from '@/lib/format'
import type { Consultation } from '@/lib/types'
import { CalendarClock, MapPin, MessageSquare, Users } from 'lucide-react'
import Link from 'next/link'

const channelLabels: Record<string, string> = {
  web: 'Web',
  ivr: 'IVR',
  sms: 'SMS',
  voice: 'Voice',
}

export function ConsultationCard({ c }: { c: Consultation }) {
  const j = getJurisdiction(c.jurisdictionId)
  const progress = pct(c.participants, c.target)
  const meta = statusMeta[c.status]
  const dl = daysLeft(c.endDate)

  return (
    <StaggerItem>
      <Link href={`/citizen/consultations/${c.id}`} className="group block h-full">
        <Card className="flex h-full flex-col p-5 transition-all group-hover:-translate-y-0.5 group-hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="outline" className="bg-muted/50">
              {c.category}
            </Badge>
            <Badge variant={meta.variant}>{meta.label}</Badge>
          </div>
          <h3 className="mt-3 text-base font-semibold leading-snug tracking-tight text-balance">
            {c.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground leading-relaxed">
            {c.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {j?.name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="size-3.5" />
              {c.status === 'upcoming'
                ? `Opens ${formatDate(c.startDate)}`
                : c.status === 'open'
                  ? dl > 0
                    ? `${dl} days left`
                    : 'Closing today'
                  : `Closed ${formatDate(c.endDate)}`}
            </span>
          </div>

          <div className="mt-auto pt-4">
            {c.status !== 'upcoming' ? (
              <>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <Users className="size-3.5" /> {c.participants.toLocaleString('en-IN')}{' '}
                    participated
                  </span>
                  <span className="font-semibold text-foreground">{progress}%</span>
                </div>
                <Progress value={progress} />
              </>
            ) : (
              <p className="text-xs text-muted-foreground">
                {c.target.toLocaleString('en-IN')} eligible citizens will be invited.
              </p>
            )}
            <div className="mt-3 flex items-center gap-1.5">
              <MessageSquare className="size-3.5 text-muted-foreground" />
              <div className="flex flex-wrap gap-1">
                {c.channels.map((ch) => (
                  <span
                    key={ch}
                    className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
                  >
                    {channelLabels[ch]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </StaggerItem>
  )
}
