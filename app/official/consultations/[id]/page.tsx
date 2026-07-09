'use client'

import { PageHeader } from '@/components/app-shell'
import { PageTransition } from '@/components/page-transition'
import { ProductionBadge } from '@/components/simulation-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatDate, pct, statusMeta } from '@/lib/format'
import { getClusters, getConsultation } from '@/mock-data/consultations'
import { getDecisionByConsultationId } from '@/mock-data/decisions'
import { getJurisdiction } from '@/mock-data/jurisdictions'
import {
  ArrowLeft,
  CheckCircle2,
  FileCheck2,
  Loader2,
  MapPin,
  ScrollText,
  Users,
} from 'lucide-react'
import Link from 'next/link'
import { notFound, useParams } from 'next/navigation'
import { useState } from 'react'

const sentimentVariant = {
  support: 'success',
  oppose: 'destructive',
  conditional: 'warning',
} as const

type PublishStep = 'review' | 'confirming' | 'published'

export default function OfficialConsultationReviewPage() {
  const { id } = useParams<{ id: string }>()
  const consultation = getConsultation(id)
  const clusters = consultation ? getClusters(consultation.id) : []

  const [publishStep, setPublishStep] = useState<PublishStep>('review')
  const [rationale, setRationale] = useState(
    clusters.length > 0
      ? `Based on AI consensus: ${clusters[0].label} (${clusters[0].share}%) is the dominant position. ${clusters.find((c) => c.sentiment === 'conditional') ? 'Conditional views requesting fee relief for low-income households will be incorporated.' : ''}`
      : 'Based on community participation and official review of submitted statements.',
  )

  if (!consultation) notFound()

  const j = getJurisdiction(consultation.jurisdictionId)
  const progress = pct(consultation.participants, consultation.target)
  const meta = statusMeta[consultation.status]
  const decision = getDecisionByConsultationId(consultation.id)

  function handlePublish() {
    setPublishStep('confirming')
    setTimeout(() => setPublishStep('published'), 2000)
  }

  if (publishStep === 'published') {
    return (
      <PageTransition>
        <div className="flex flex-col items-center justify-center px-5 py-24 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-success/12 text-success">
            <CheckCircle2 className="size-8" />
          </span>
          <h1 className="mt-4 text-2xl font-bold">Decision published</h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            The Sabha Patra has been signed and notifications are being sent to all eligible citizens.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3">
            <Button variant="outline" render={<Link href="/official">Back to dashboard</Link>} />
            {decision ? (
              <Button render={<Link href={`/citizen/decisions/${decision.id}`}>View decision letter</Link>} />
            ) : (
              <p className="max-w-sm text-sm text-muted-foreground">
                Decision will be published after consultation closes.
              </p>
            )}
          </div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <PageHeader
        title="Review &amp; publish"
        description={consultation.title}
        action={
          <Button
            variant="outline"
            size="sm"
            render={<Link href="/official"><ArrowLeft /> Dashboard</Link>}
          />
        }
      />

      <div className="space-y-6 px-5 py-6 md:px-8">
        <Card className="p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{consultation.category}</Badge>
            <Badge variant={meta.variant}>{meta.label}</Badge>
            <ProductionBadge />
          </div>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{consultation.objective}</p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {j?.name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5" />
              {consultation.participants.toLocaleString('en-IN')} participants ({progress}%)
            </span>
            <span>Closes {formatDate(consultation.endDate)}</span>
          </div>
          <Progress value={progress} className="mt-3" />
        </Card>

        <Tabs defaultValue="consensus">
          <TabsList>
            <TabsTrigger value="consensus">AI Consensus</TabsTrigger>
            <TabsTrigger value="statements">Statements ({consultation.statements.length})</TabsTrigger>
            <TabsTrigger value="publish">Approve &amp; Publish</TabsTrigger>
          </TabsList>

          <TabsContent value="consensus" className="mt-4 space-y-4">
            {clusters.length > 0 ? (
              clusters.map((cl) => (
                <Card key={cl.id} className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold">{cl.label}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{cl.summary}</p>
                    </div>
                    <Badge variant={sentimentVariant[cl.sentiment]}>{cl.share}%</Badge>
                  </div>
                  <Progress value={cl.share} className="mt-3" />
                  <ul className="mt-3 space-y-1">
                    {cl.representativeStatements.map((rs) => (
                      <li key={rs} className="text-sm text-muted-foreground">"{rs}"</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {cl.sourceCount.toLocaleString('en-IN')} source statements · Sentiment: {cl.sentiment}
                  </p>
                </Card>
              ))
            ) : (
              <Card className="p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  AI clustering data is not yet available for this consultation.
                </p>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="statements" className="mt-4 space-y-3">
            {consultation.statements.map((s) => (
              <Card key={s.id} className="p-4">
                <p className="text-sm leading-relaxed">{s.text}</p>
                <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{s.author}</span>
                  <span>Agree: {s.agree}</span>
                  <span>Disagree: {s.disagree}</span>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="publish" className="mt-4 space-y-4">
            <Card className="p-5">
              <div className="flex items-center gap-2">
                <ScrollText className="size-5 text-primary" />
                <h2 className="text-base font-semibold">Draft Sabha Patra</h2>
              </div>

              {clusters.length > 0 && (
                <div className="mt-4 rounded-xl bg-muted p-4">
                  <p className="text-xs font-medium text-muted-foreground">AI CONSENSUS SUMMARY</p>
                  <p className="mt-2 text-sm leading-relaxed">
                    {consultation.participants.toLocaleString('en-IN')} participants across all channels.
                    Dominant position: <strong>{clusters[0].label}</strong> ({clusters[0].share}%).
                    {clusters.length > 1 && ` Secondary: ${clusters[1].label} (${clusters[1].share}%).`}
                  </p>
                </div>
              )}

              <label className="mt-4 block">
                <span className="text-sm font-medium">Official rationale</span>
                <textarea
                  value={rationale}
                  onChange={(e) => setRationale(e.target.value)}
                  rows={4}
                  className="mt-1.5 w-full resize-none rounded-xl border border-border bg-background px-3 py-2.5 text-sm leading-relaxed outline-none focus:ring-2 focus:ring-ring"
                />
              </label>

              <div className="mt-4 rounded-xl border border-border p-4 text-sm">
                <p className="font-medium">Proposed outcome</p>
                <p className="mt-1 text-muted-foreground leading-relaxed">
                  Approve the {consultation.title.toLowerCase()} with modifications reflecting the dominant
                  conditional cluster, as recommended by the AI consensus engine.
                </p>
              </div>

              {publishStep === 'confirming' ? (
                <div className="mt-5 flex items-center justify-center gap-2 text-sm text-primary">
                  <Loader2 className="size-4 animate-spin" />
                  Signing and publishing Sabha Patra…
                </div>
              ) : (
                <Button className="mt-5 w-full" onClick={handlePublish} disabled={rationale.trim().length < 20}>
                  <FileCheck2 /> Approve &amp; publish decision
                </Button>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageTransition>
  )
}
