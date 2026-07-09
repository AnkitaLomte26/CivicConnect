'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface ProgressProps {
  value: number
  className?: string
  indicatorClassName?: string
  animate?: boolean
}

export function Progress({
  value,
  className,
  indicatorClassName,
  animate = true,
}: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)}
    >
      <motion.div
        className={cn('h-full rounded-full bg-primary', indicatorClassName)}
        initial={animate ? { width: 0 } : false}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
