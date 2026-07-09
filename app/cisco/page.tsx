'use client'

import { CiscoGrid } from '@/components/cisco-architecture'
import { PageTransition, Stagger } from '@/components/page-transition'
import { ProductionBadge } from '@/components/simulation-badge'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { ArrowDown } from 'lucide-react'

const flowLayers = [
  { title: 'Access Layer', tech: 'Cisco Meraki', desc: 'Cloud-managed Wi-Fi brings offline citizens online at panchayat hubs.' },
  { title: 'Identity Layer', tech: 'Cisco Duo', desc: 'MFA enforces one-person-one-voice without exposing identity.' },
  { title: 'Engagement Layer', tech: 'Webex + IVR/SMS Gateways', desc: 'Multilingual town halls and multi-channel participation.' },
  { title: 'Security Layer', tech: 'Cisco Umbrella', desc: 'DNS-layer protection against manipulation and phishing.' },
  { title: 'Intelligence Layer', tech: 'Splunk + AI Clustering', desc: 'Cross-channel analytics, integrity checks and consensus.' },
  { title: 'Assurance Layer', tech: 'Cisco ThousandEyes', desc: 'End-to-end reachability so no region is excluded.' },
]

export default function CiscoPage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <main className="mx-auto max-w-6xl px-5 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="default" className="gap-1.5">
              Cisco-powered architecture
            </Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance md:text-5xl">
              A civic platform on enterprise-grade Cisco infrastructure
            </h1>
            <p className="mt-4 text-muted-foreground text-pretty">
              CivicConnect is architected to deploy on Cisco&apos;s connectivity, collaboration,
              security and observability stack. Every badge below marks a real production
              integration point — this proof of concept simulates the data they would provide.
            </p>
          </div>

          <section className="mt-14">
            <Stagger>
              <CiscoGrid />
            </Stagger>
          </section>

          <section className="mt-16">
            <h2 className="text-center text-2xl font-bold tracking-tight">
              Reference deployment topology
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted-foreground">
              How a citizen&apos;s participation travels through the Cisco stack to a legitimate,
              auditable decision.
            </p>
            <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-2">
              {flowLayers.map((layer, i) => (
                <div key={layer.title} className="flex w-full flex-col items-center gap-2">
                  <Card className="w-full p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold">{layer.title}</p>
                        <p className="text-xs text-primary">{layer.tech}</p>
                      </div>
                      <ProductionBadge />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {layer.desc}
                    </p>
                  </Card>
                  {i < flowLayers.length - 1 && (
                    <ArrowDown className="size-4 text-muted-foreground" />
                  )}
                </div>
              ))}
            </div>
          </section>
        </main>
      </PageTransition>
      <SiteFooter />
    </>
  )
}
