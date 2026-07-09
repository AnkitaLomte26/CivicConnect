'use client'

import { PageHeader } from '@/components/app-shell'
import { PageTransition, Stagger, StaggerItem } from '@/components/page-transition'
import { SimulationBadge } from '@/components/simulation-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  ageRepresentation,
  channelSplit,
  genderRepresentation,
  integrityAlerts,
  participationTrend,
  representationAlerts,
  wardHeatmap,
} from '@/mock-data/analytics'
import { consultations } from '@/mock-data/consultations'
import { pct } from '@/lib/format'
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  MessageSquareQuote,
  ShieldAlert,
  Users,
} from 'lucide-react'
import Link from 'next/link'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const CHART_COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)']

export default function OfficialDashboard() {
  const open = consultations.filter((c) => c.status === 'open')
  const active = consultations.find((c) => c.id === 'c-water-2025')!

  const trendData = participationTrend.map((d) => ({
    day: d.day,
    total: d.web + d.ivr + d.sms + d.voice,
  }))

  return (
    <PageTransition>
      <PageHeader
        title="Official console"
        description="Monitor participation, review AI consensus and publish decisions for your jurisdiction."
        action={<SimulationBadge label="Simulated analytics" />}
      />

      <div className="space-y-8 px-5 py-6 md:px-8">
        {/* Stats */}
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MessageSquareQuote, label: 'Open consultations', value: open.length, tone: 'text-primary' },
            { icon: Users, label: 'Active participants', value: active.participants.toLocaleString('en-IN'), tone: 'text-success' },
            { icon: BarChart3, label: 'Participation rate', value: `${pct(active.participants, active.target)}%`, tone: 'text-primary' },
            { icon: ShieldAlert, label: 'Integrity alerts', value: integrityAlerts.length, tone: 'text-warning-foreground' },
          ].map((s) => (
            <StaggerItem key={s.label}>
              <Card className="p-5">
                <span className="flex size-10 items-center justify-center rounded-xl bg-muted">
                  <s.icon className={`size-5 ${s.tone}`} />
                </span>
                <p className="mt-3 text-2xl font-bold tracking-tight">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Active consultation CTA */}
        <Card className="flex flex-col items-start justify-between gap-4 bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold">{active.title}</h2>
            <p className="mt-1 text-sm text-primary-foreground/80">
              {active.participants.toLocaleString('en-IN')} participants · {pct(active.participants, active.target)}% of target · Review AI consensus before publishing.
            </p>
          </div>
          <Button
            variant="secondary"
            className="shrink-0"
            render={<Link href={`/official/consultations/${active.id}`}>Review &amp; publish <ArrowRight /></Link>}
          />
        </Card>

        {/* Charts row */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h2 className="text-base font-semibold">Participation trend</h2>
            <p className="text-sm text-muted-foreground">24x7 Piped Water Supply — daily totals</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="total" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.15} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-base font-semibold">Channel split</h2>
            <p className="text-sm text-muted-foreground">Participation by channel</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={channelSplit} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                    {channelSplit.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Representation */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h2 className="text-base font-semibold">Gender representation</h2>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={genderRepresentation}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="eligible" fill="var(--chart-5)" name="Eligible" />
                  <Bar dataKey="participated" fill="var(--chart-1)" name="Participated" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-base font-semibold">Age representation</h2>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ageRepresentation}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="eligible" fill="var(--chart-5)" name="Eligible" />
                  <Bar dataKey="participated" fill="var(--chart-2)" name="Participated" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Ward heatmap */}
        <Card className="p-5">
          <h2 className="text-base font-semibold">Ward participation heatmap</h2>
          <p className="text-sm text-muted-foreground">Sector-wise participation rates</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {wardHeatmap.map((w) => (
              <div key={w.ward} className="rounded-xl border border-border p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{w.ward}</span>
                  <Badge variant={w.participation < 50 ? 'warning' : 'success'}>{w.participation}%</Badge>
                </div>
                <Progress value={w.participation} className="mt-2" />
                <p className="mt-1 text-xs text-muted-foreground">{w.voters.toLocaleString('en-IN')} voters</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Alerts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-5">
            <h2 className="text-base font-semibold">Integrity alerts</h2>
            <ul className="mt-3 divide-y divide-border">
              {integrityAlerts.map((a) => (
                <li key={a.id} className="flex items-start gap-3 py-3">
                  <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warning-foreground" />
                  <div>
                    <p className="text-sm font-medium">{a.title}</p>
                    <p className="text-xs text-muted-foreground">{a.detail}</p>
                    <Badge variant="muted" className="mt-1">{a.severity}</Badge>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <h2 className="text-base font-semibold">Representation gaps</h2>
            <ul className="mt-3 divide-y divide-border">
              {representationAlerts.map((a) => (
                <li key={a.id} className="flex items-start gap-3 py-3">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" />
                  <div>
                    <p className="text-sm font-medium">{a.segment}</p>
                    <p className="text-xs text-muted-foreground">{a.detail}</p>
                    <Badge variant={a.severity === 'high' ? 'destructive' : 'warning'} className="mt-1">
                      {a.severity}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
