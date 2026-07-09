'use client'

import { Card } from '@/components/ui/card'
import { ProductionBadge } from '@/components/simulation-badge'
import { StaggerItem } from '@/components/page-transition'
import {
  Activity,
  BarChart3,
  Lock,
  ShieldCheck,
  Video,
  Wifi,
  type LucideIcon,
} from 'lucide-react'

interface CiscoProduct {
  name: string
  role: string
  layer: string
  description: string
  icon: LucideIcon
}

export const ciscoProducts: CiscoProduct[] = [
  {
    name: 'Cisco Meraki',
    role: 'Community Connectivity',
    layer: 'Access',
    description:
      'Cloud-managed Wi-Fi at panchayat offices, schools and common service centres brings citizens who lack home broadband online to participate.',
    icon: Wifi,
  },
  {
    name: 'Cisco Webex',
    role: 'Deliberation & Gram Sabha Meetings',
    layer: 'Engagement',
    description:
      'Officials host live consultation town halls and record multilingual explainer sessions that stream to citizens across the jurisdiction.',
    icon: Video,
  },
  {
    name: 'Cisco Duo',
    role: 'Secure One-Person-One-Voice Login',
    layer: 'Identity',
    description:
      'Multi-factor verification ties each participation to a single verified citizen without ever exposing their identity in the results.',
    icon: Lock,
  },
  {
    name: 'Cisco Umbrella',
    role: 'DNS-Layer Security',
    layer: 'Security',
    description:
      'Protects the consultation platform from phishing and manipulation campaigns that could distort a public decision.',
    icon: ShieldCheck,
  },
  {
    name: 'Cisco ThousandEyes',
    role: 'Network Assurance',
    layer: 'Observability',
    description:
      'Monitors reachability of IVR, SMS and web channels across rural networks so no region is silently excluded.',
    icon: Activity,
  },
  {
    name: 'Splunk',
    role: 'Analytics & Integrity Intelligence',
    layer: 'Intelligence',
    description:
      'Aggregates cross-channel signals to detect duplicate-device patterns and fuels the representation and integrity dashboards.',
    icon: BarChart3,
  },
]

export function CiscoGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ciscoProducts.map((p) => {
        const Icon = p.icon
        return (
          <StaggerItem key={p.name}>
            <Card className="h-full p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <ProductionBadge />
              </div>
              <h3 className="mt-4 text-base font-semibold">{p.name}</h3>
              <p className="text-sm font-medium text-primary">{p.role}</p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {p.description}
              </p>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {p.layer} Layer
              </p>
            </Card>
          </StaggerItem>
        )
      })}
    </div>
  )
}
