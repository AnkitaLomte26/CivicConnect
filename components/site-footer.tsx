import { Logo } from '@/components/logo'
import { SimulationBadge } from '@/components/simulation-badge'
import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground leading-relaxed">
            A participative democracy network for India&apos;s Gram Panchayats and Ward Sabhas.
            Every voice, every channel, one transparent decision.
          </p>
          <SimulationBadge label="Proof of Concept" />
        </div>
        <FooterCol
          title="Platform"
          links={[
            { href: '/login', label: 'Citizen sign in' },
            { href: '/login', label: 'Official console' },
            { href: '/#how', label: 'How it works' },
            { href: '/#features', label: 'Features' },
          ]}
        />
        <FooterCol
          title="Technology"
          links={[
            { href: '/cisco', label: 'Cisco Architecture' },
            { href: '/cisco', label: 'Security & Integrity' },
            { href: '/#workflow', label: 'Consultation workflow' },
          ]}
        />
        <FooterCol
          title="Governance"
          links={[
            { href: '/login', label: 'One person, one voice' },
            { href: '/login', label: 'Identity protection' },
            { href: '/login', label: 'Audit & transparency' },
          ]}
        />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>Built for Cisco&apos;s Silver Flag CSR Challenge · Frontend proof of concept</p>
          <p>© 2026 CivicConnect · Simulated demonstration only</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  links,
}: {
  title: string
  links: { href: string; label: string }[]
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
