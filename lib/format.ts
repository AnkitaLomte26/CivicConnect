import type { ConsultationStatus } from './types'

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function daysLeft(endIso: string) {
  const end = new Date(endIso).getTime()
  const now = new Date('2026-07-09').getTime()
  const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24))
  return diff
}

export const statusMeta: Record<
  ConsultationStatus,
  { label: string; variant: 'default' | 'success' | 'warning' | 'muted' }
> = {
  open: { label: 'Open', variant: 'success' },
  upcoming: { label: 'Upcoming', variant: 'warning' },
  closed: { label: 'Closed', variant: 'muted' },
  published: { label: 'Published', variant: 'default' },
}

export function pct(part: number, total: number) {
  if (!total) return 0
  return Math.round((part / total) * 100)
}
