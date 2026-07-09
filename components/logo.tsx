import { cn } from '@/lib/utils'

export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string
  showWordmark?: boolean
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="relative inline-flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <svg viewBox="0 0 24 24" className="size-4.5" fill="none" aria-hidden="true">
          <path
            d="M12 3c2 2.5 2 6 0 9-2-3-2-6.5 0-9Z"
            fill="currentColor"
            opacity="0.9"
          />
          <circle cx="6" cy="15" r="2.4" fill="currentColor" opacity="0.65" />
          <circle cx="18" cy="15" r="2.4" fill="currentColor" opacity="0.65" />
          <circle cx="12" cy="19.5" r="2.4" fill="currentColor" />
        </svg>
      </span>
      {showWordmark && (
        <span className="font-display text-[15px] font-bold tracking-tight text-foreground">
          Civic<span className="text-primary">Connect</span>
        </span>
      )}
    </span>
  )
}
