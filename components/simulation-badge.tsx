import { cn } from '@/lib/utils'
import { FlaskConical } from 'lucide-react'

export function SimulationBadge({
  label = 'Simulation',
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <span
      title="This feature is simulated for the proof of concept. No real backend, gateway or provider is connected."
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-warning/40 bg-warning/12 px-2 py-0.5 text-[11px] font-medium text-warning-foreground',
        className,
      )}
    >
      <FlaskConical className="size-3" />
      {label}
    </span>
  )
}

export function ProductionBadge({ className }: { className?: string }) {
  return (
    <span
      title="In a production deployment this component integrates with the real Cisco service."
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground',
        className,
      )}
    >
      Production Integration
    </span>
  )
}
