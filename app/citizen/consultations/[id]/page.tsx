'use client'

import { OpinionComposer } from '@/components/opinion-composer'
import { PageHeader } from '@/components/app-shell'
import { PageTransition } from '@/components/page-transition'
import { SimulationBadge } from '@/components/simulation-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { daysLeft, formatDate, pct, statusMeta } from '@/lib/format'
import type { Statement } from '@/lib/types'
import { getClusters, getConsultation } from '@/mock-data/consultations'
import { getJurisdiction } from '@/mock-data/jurisdictions'
import {
  ArrowLeft,
  CalendarClock,
  Languages,
  MapPin,
  MessageSquare,
  ThumbsDown,
  ThumbsUp,
  Users,
} from 'lucide-react'
import Link from 'next/link'
import { notFound, useParams } from 'next/navigation'
import { useMemo, useState } from 'react'

const channelLabels: Record<string, string> = {
  web: 'Web',
  ivr: 'IVR',
  sms: 'SMS',
  voice: 'Voice',
}

const sentimentVariant = {
  support: 'success',
  oppose: 'destructive',
  conditional: 'warning',
} as const

type Vote = 'agree' | 'disagree' | null

export default function ConsultationDetailPage() {
  const { id } = useParams<{ id: string }>()
  const consultation = getConsultation(id)
  const [votes, setVotes] = useState<Record<string, Vote>>({})

  const statements = useMemo(() => {
    if (!consultation) return []
    return consultation.statements.map((s) => {
      const vote = votes[s.id]
      const agree = s.agree + (vote === 'agree' ? 1 : 0)
      const disagree = s.disagree + (vote === 'disagree' ? 1 : 0)
      return { ...s, agree, disagree }
    })
  }, [consultation, votes])

  if (!consultation) notFound()

  const j = getJurisdiction(consultation.jurisdictionId)
  const clusters = getClusters(consultation.id)
  const progress = pct(consultation.participants, consultation.target)
  const meta = statusMeta[consultation.status]
  const dl = daysLeft(consultation.endDate)

  function handleVote(statementId: string, vote: Vote) {
    setVotes((prev) => ({
      ...prev,
      [statementId]: prev[statementId] === vote ? null : vote,
    }))
  }

  return (
    <PageTransition>
      <PageHeader
        title={consultation.title}
        description={consultation.summary}
        action={
          <Button
            variant="outline"
            size="sm"
            render={<Link href="/citizen/consultations"><ArrowLeft /> Back</Link>}
          />
        }
      />

      <div className="space-y-6 px-5 py-6 md:px-8">
        {/* Header meta */}
        <Card className="p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="bg-muted/50">{consultation.category}</Badge>
            <Badge variant={meta.variant}>{meta.label}</Badge>
            {consultation.status === 'open' && (
              <Badge variant="warning">{dl > 0 ? `${dl} days left` : 'Closing today'}</Badge>
            )}
          </div>

          <div className="mt-4 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2 lg:grid-cols-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-primary" /> {j?.name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="size-3.5" />
              {formatDate(consultation.startDate)} – {formatDate(consultation.endDate)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5" />
              {consultation.participants.toLocaleString('en-IN')} / {consultation.target.toLocaleString('en-IN')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Languages className="size-3.5" />
              {consultation.languages.join(', ')}
            </span>
          </div>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Participation progress</span>
              <span className="font-semibold text-foreground">{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>

          <div className="mt-3 flex flex-wrap gap-1">
            {consultation.channels.map((ch) => (
              <span
                key={ch}
                className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
              >
                {channelLabels[ch]}
              </span>
            ))}
          </div>
        </Card>

        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="statements">
              Statements
              {consultation.statements.length > 0 && (
                <Badge variant="muted" className="ml-1 px-1.5 py-0">{consultation.statements.length}</Badge>
              )}
            </TabsTrigger>
            {clusters.length > 0 && (
              <TabsTrigger value="consensus">AI Consensus</TabsTrigger>
            )}
            {consultation.status === 'open' && (
              <TabsTrigger value="participate">Participate</TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4">
            <Card className="p-5">
              <h2 className="text-base font-semibold">Objective</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{consultation.objective}</p>
            </Card>
            {consultation.decisionId && (
              <Card className="flex items-center justify-between p-5">
                <div>
                  <h2 className="text-base font-semibold">Decision published</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    The Sabha Patra for this consultation is available.
                  </p>
                </div>
                <Button
                  size="sm"
                  render={<Link href={`/citizen/decisions/${consultation.decisionId}`}>View decision letter</Link>}
                />
              </Card>
            )}
          </TabsContent>

          <TabsContent value="statements" className="mt-4 space-y-4">
            {statements.length > 0 ? (
              statements.map((s) => (
                <StatementCard
                  key={s.id}
                  statement={s}
                  vote={votes[s.id] ?? null}
                  onVote={(v) => handleVote(s.id, v)}
                />
              ))
            ) : (
              <Card className="p-8 text-center">
                <MessageSquare className="mx-auto size-8 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">
                  No community statements yet. Be the first to participate.
                </p>
              </Card>
            )}
          </TabsContent>

          {clusters.length > 0 && (
            <TabsContent value="consensus" className="mt-4 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  AI-clustered positions from {consultation.participants.toLocaleString('en-IN')} participants.
                </p>
                <SimulationBadge label="AI clustering simulated" />
              </div>
              {clusters.map((cl) => (
                <Card key={cl.id} className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold">{cl.label}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{cl.summary}</p>
                    </div>
                    <Badge variant={sentimentVariant[cl.sentiment]}>{cl.share}%</Badge>
                  </div>
                  <div className="mt-3">
                    <Progress value={cl.share} />
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {cl.representativeStatements.map((rs) => (
                      <li key={rs} className="text-sm text-muted-foreground before:mr-2 before:content-['“'] after:content-['”']">
                        {rs}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Based on {cl.sourceCount.toLocaleString('en-IN')} statements
                  </p>
                </Card>
              ))}
            </TabsContent>
          )}

          {consultation.status === 'open' && (
            <TabsContent value="participate" className="mt-4">
              <OpinionComposer consultation={consultation} />
            </TabsContent>
          )}
        </Tabs>
      </div>
    </PageTransition>
  )
}

function StatementCard({
  statement,
  vote,
  onVote,
}: {
  statement: Statement & { agree: number; disagree: number }
  vote: Vote
  onVote: (v: Vote) => void
}) {
  return (
    <Card className="p-5">
      <p className="text-sm leading-relaxed">{statement.text}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{statement.author}</span>
          <span>·</span>
          <span className="rounded-md bg-muted px-1.5 py-0.5 font-medium">
            {channelLabels[statement.channel]}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={vote === 'agree' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onVote('agree')}
          >
            <ThumbsUp /> {statement.agree.toLocaleString('en-IN')}
          </Button>
          <Button
            variant={vote === 'disagree' ? 'destructive' : 'outline'}
            size="sm"
            onClick={() => onVote('disagree')}
          >
            <ThumbsDown /> {statement.disagree.toLocaleString('en-IN')}
          </Button>
        </div>
      </div>
    </Card>
  )
}
