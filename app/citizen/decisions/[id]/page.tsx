'use client'

import { PageHeader } from '@/components/app-shell'
import { PageTransition } from '@/components/page-transition'
import { SimulationBadge } from '@/components/simulation-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { formatDate } from '@/lib/format'
import { getConsultation } from '@/mock-data/consultations'
import { getDecision } from '@/mock-data/decisions'
import { getJurisdiction } from '@/mock-data/jurisdictions'
import {
  ArrowLeft,
  CheckCircle2,
  Printer,
  ScrollText,
  ShieldCheck,
} from 'lucide-react'
import Link from 'next/link'
import { notFound, useParams } from 'next/navigation'
import { useMemo } from 'react'

function AuditQrCode({ hash }: { hash: string }) {
  const cells = useMemo(() => {
    const size = 21
    const grid: boolean[] = []
    for (let i = 0; i < size * size; i++) {
      const ch = hash.charCodeAt(i % hash.length)
      grid.push((ch + i) % 3 !== 0)
    }
    return { size, grid }
  }, [hash])

  return (
    <svg
      viewBox={`0 0 ${cells.size} ${cells.size}`}
      className="size-28 rounded-lg border border-border bg-white p-1"
      aria-label="Audit verification QR code"
    >
      {cells.grid.map((filled, i) => {
        if (!filled) return null
        const x = i % cells.size
        const y = Math.floor(i / cells.size)
        return <rect key={i} x={x} y={y} width={1} height={1} fill="currentColor" className="text-foreground" />
      })}
    </svg>
  )
}

export default function DecisionLetterPage() {
  const { id } = useParams<{ id: string }>()
  const decision = getDecision(id)

  if (!decision) notFound()

  const consultation = getConsultation(decision.consultationId)
  const j = consultation ? getJurisdiction(consultation.jurisdictionId) : undefined

  function handlePrint() {
    window.print()
  }

  return (
    <PageTransition>
      <div className="no-print">
        <PageHeader
          title="Sabha Patra"
          description="Official decision letter — auditable and tamper-evident."
          action={
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                render={<Link href="/citizen"><ArrowLeft /> Dashboard</Link>}
              />
              <Button size="sm" onClick={handlePrint}>
                <Printer /> Print
              </Button>
            </div>
          }
        />
      </div>

      <div className="px-5 py-6 md:px-8">
        <Card className="decision-letter mx-auto max-w-3xl overflow-hidden">
          {/* Letterhead */}
          <div className="border-b border-border bg-primary/5 p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <ScrollText className="size-5 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Sabha Patra · Decision Letter
                  </span>
                </div>
                <h1 className="mt-3 text-xl font-bold tracking-tight md:text-2xl">{decision.title}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{j?.name}</p>
              </div>
              <div className="print-only">
                <AuditQrCode hash={decision.auditHash} />
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6 md:p-8">
            <div className="flex flex-wrap gap-2">
              <Badge variant="success">
                <CheckCircle2 className="size-3" /> Approved
              </Badge>
              <Badge variant="outline">Published {formatDate(decision.publishedDate)}</Badge>
              <SimulationBadge label="Simulated document" className="no-print" />
            </div>

            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Outcome</h2>
              <p className="mt-2 text-sm leading-relaxed">{decision.outcome}</p>
            </section>

            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Official rationale</h2>
              <p className="mt-2 text-sm leading-relaxed">{decision.rationale}</p>
            </section>

            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">AI consensus summary</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{decision.aiSummary}</p>
            </section>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border p-4">
                <p className="text-xs font-medium text-muted-foreground">Participation</p>
                <p className="mt-1 text-2xl font-bold">{decision.participation}%</p>
                <Progress value={Math.min(decision.participation, 100)} className="mt-2" />
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="text-xs font-medium text-muted-foreground">Legitimacy score</p>
                <p className="mt-1 text-2xl font-bold">{decision.legitimacyScore}%</p>
                <Progress value={decision.legitimacyScore} className="mt-2" indicatorClassName="bg-success" />
              </div>
            </div>

            <section className="rounded-xl border border-border bg-muted/40 p-4">
              <div className="flex items-start gap-4">
                <div className="no-print">
                  <AuditQrCode hash={decision.auditHash} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="size-4 text-success" />
                    <h2 className="text-sm font-semibold">Audit verification</h2>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted-foreground break-all">{decision.auditHash}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Scan the QR code or verify this hash to confirm the decision has not been altered.
                  </p>
                </div>
              </div>
            </section>

            <footer className="border-t border-border pt-6">
              <p className="text-sm font-semibold">{decision.officialName}</p>
              <p className="text-sm text-muted-foreground">{decision.officialTitle}</p>
              <p className="mt-3 text-xs text-muted-foreground">
                Issued under the Participative Democracy Network · One person, one voice
              </p>
            </footer>
          </div>
        </Card>

        {consultation && (
          <div className="mx-auto mt-4 max-w-3xl no-print">
            <Button
              variant="ghost"
              size="sm"
              render={<Link href={`/citizen/consultations/${consultation.id}`}>View original consultation</Link>}
            />
          </div>
        )}
      </div>
    </PageTransition>
  )
}
