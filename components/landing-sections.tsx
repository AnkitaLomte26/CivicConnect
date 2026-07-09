'use client'

import { CiscoGrid } from '@/components/cisco-architecture'
import { Stagger, StaggerItem } from '@/components/page-transition'
import { SimulationBadge } from '@/components/simulation-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  FileCheck2,
  Languages,
  MessageSquare,
  Mic,
  Phone,
  Radio,
  ScrollText,
  Send,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Vote,
} from 'lucide-react'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)] [background-size:22px_22px] opacity-40" />
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center"
        >
          <Badge variant="outline" className="gap-1.5 bg-card py-1">
            <Sparkles className="text-primary" />
            AI-powered participative democracy
          </Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl">
            Every citizen&apos;s voice, in every decision your local government makes.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground text-pretty">
            CivicConnect lets Gram Panchayats and Ward Sabhas consult their people across web,
            voice, SMS and IVR — then uses AI to turn thousands of opinions into a clear, fair,
            auditable consensus.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button size="lg" className="h-11 px-5 text-sm" render={<Link href="/login">Participate as a citizen<ArrowRight /></Link>} />
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-5 text-sm"
              render={<Link href="/login">Open official console</Link>}
            />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Not a complaint portal — a deliberation network. This is a frontend proof of concept.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 grid gap-4 sm:grid-cols-3"
        >
          {[
            { icon: UsersRound, stat: '76,000+', label: 'Eligible citizens across 4 jurisdictions' },
            { icon: Languages, stat: '7 languages', label: 'Multilingual across every channel' },
            { icon: ShieldCheck, stat: '92% legitimacy', label: 'Average decision legitimacy score' },
          ].map((s) => (
            <Card key={s.label} className="flex items-center gap-4 p-5">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="size-5" />
              </span>
              <div>
                <p className="text-xl font-bold tracking-tight">{s.stat}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const workflowSteps = [
  { icon: ScrollText, title: 'Official creates a consultation', body: 'A clear question with an objective, timeline and channels.' },
  { icon: Send, title: 'Eligible citizens are notified', body: 'Invitations reach every voter in the jurisdiction.' },
  { icon: Vote, title: 'Citizens participate', body: 'Via web, voice note, SMS or an IVR phone call.' },
  { icon: Bot, title: 'AI clusters opinions', body: 'Thousands of statements become a handful of clear positions.' },
  { icon: Sparkles, title: 'Official reviews consensus', body: 'Majority and minority views, side by side.' },
  { icon: FileCheck2, title: 'Decision is published', body: 'A signed, auditable decision letter — the Sabha Patra.' },
  { icon: Radio, title: 'Everyone hears the outcome', body: 'Every eligible citizen receives the final decision.' },
]

export function Workflow() {
  return (
    <section id="workflow" className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="default">The golden workflow</Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance md:text-4xl">
            One transparent journey from question to decision
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            Everything in CivicConnect revolves around a single, accountable loop. Nothing is
            hidden, and no voice is lost along the way.
          </p>
        </div>
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((step, i) => (
            <StaggerItem key={step.title}>
              <Card className="relative h-full p-5">
                <span className="absolute right-4 top-4 text-xs font-bold text-muted-foreground/50">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-sm font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{step.body}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

const features = [
  { icon: Phone, title: 'Truly multi-channel', body: 'Web app, IVR phone calls, SMS keywords and recorded voice notes — designed for citizens with any device or literacy level.' },
  { icon: Bot, title: 'AI opinion clustering', body: 'Natural-language statements are grouped into clear positions with majority, minority and conditional views surfaced honestly.' },
  { icon: ShieldCheck, title: 'One person, one voice', body: 'Verified participation with identity fully protected. Dashboards use pseudonyms and never reveal individual votes.' },
  { icon: UsersRound, title: 'Representation intelligence', body: 'Live gender, age and neighbourhood gap detection so under-represented groups can be re-engaged before decisions close.' },
  { icon: FileCheck2, title: 'Auditable decisions', body: 'Every outcome ships as a signed decision letter with a tamper-evident audit hash and QR code for verification.' },
  { icon: Languages, title: 'Multilingual by default', body: 'Consultations, notifications and decisions are delivered in the citizen&apos;s preferred Indian language.' },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="default">Platform capabilities</Badge>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance md:text-4xl">
          Built for legitimacy, reach and trust
        </h2>
        <p className="mt-3 text-muted-foreground text-pretty">
          The features that make a public decision credible — inclusion, transparency and
          integrity — are the product, not an afterthought.
        </p>
      </div>
      <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <StaggerItem key={f.title}>
            <Card className="h-full p-6 transition-all hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.body}</p>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}

const channels = [
  { icon: MessageSquare, name: 'Web & App', desc: 'Rich deliberation experience' },
  { icon: Phone, name: 'IVR Call', desc: 'Press 1 to agree, 2 to disagree' },
  { icon: Send, name: 'SMS', desc: 'Reply with a keyword' },
  { icon: Mic, name: 'Voice Note', desc: 'Speak in your own language' },
]

export function HowItWorks() {
  return (
    <section id="how" className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <Badge variant="default">Meet citizens where they are</Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Four channels. One consensus.
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            A farmer without a smartphone participates by phone. A student replies over SMS. A
            senior citizen records a voice note. CivicConnect merges every channel into a single,
            de-duplicated, one-person-one-voice result.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              'No smartphone or internet required to be heard',
              'Automatic de-duplication across channels',
              'Assisted participation for elderly and differently-abled citizens',
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-sm">
                <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-success" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {channels.map((c) => (
            <Card key={c.name} className="p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <c.icon className="size-5" />
              </span>
              <h3 className="mt-3 text-sm font-semibold">{c.name}</h3>
              <p className="text-sm text-muted-foreground">{c.desc}</p>
              <SimulationBadge className="mt-3" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CiscoSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="default">Cisco-powered architecture</Badge>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance md:text-4xl">
          Enterprise infrastructure, civic purpose
        </h2>
        <p className="mt-3 text-muted-foreground text-pretty">
          CivicConnect is designed to run on Cisco&apos;s connectivity, collaboration and security
          stack — bringing carrier-grade reliability to grassroots democracy.
        </p>
      </div>
      <Stagger className="mt-12">
        <CiscoGrid />
      </Stagger>
      <div className="mt-8 flex justify-center">
        <Button variant="outline" size="lg" render={<Link href="/cisco">Explore the full architecture<ArrowRight /></Link>} />
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24">
      <Card className="relative overflow-hidden border-primary/20 bg-primary p-10 text-primary-foreground md:p-14">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background:radial-gradient(circle_at_20%_20%,white,transparent_45%)]" />
        <div className="relative max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Ready to make your community&apos;s next decision together?
          </h2>
          <p className="mt-3 text-primary-foreground/80 text-pretty">
            Sign in as a citizen to participate, or open the official console to launch a
            consultation and watch consensus form in real time.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              variant="secondary"
              className="h-11 px-5 text-sm"
              render={<Link href="/login">Get started<ArrowRight /></Link>}
            />
            <Button
              size="lg"
              className="h-11 border border-primary-foreground/30 bg-transparent px-5 text-sm text-primary-foreground hover:bg-primary-foreground/10"
              render={<Link href="/cisco">See the technology</Link>}
            />
          </div>
        </div>
      </Card>
    </section>
  )
}
