'use client'

import { PageHeader } from '@/components/app-shell'
import { ConsultationCard } from '@/components/consultation-card'
import { PageTransition, Stagger } from '@/components/page-transition'
import { cn } from '@/lib/utils'
import { consultations } from '@/mock-data/consultations'
import type { ConsultationStatus } from '@/lib/types'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'

type Filter = 'all' | ConsultationStatus

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'open', label: 'Open' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'published', label: 'Published' },
]

export default function ConsultationsPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    return consultations.filter((c) => {
      const matchesFilter = filter === 'all' || c.status === filter
      const matchesQuery =
        query === '' ||
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.category.toLowerCase().includes(query.toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [filter, query])

  return (
    <PageTransition>
      <PageHeader
        title="Consultations"
        description="Every decision your jurisdiction is deliberating. Filter by status or search by topic."
      />
      <div className="space-y-6 px-5 py-6 md:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1 rounded-xl bg-muted p-1">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  filter === f.id
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <label className="flex w-full items-center gap-2 rounded-xl border border-border bg-card px-3 sm:w-72">
            <Search className="size-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search consultations…"
              className="h-9 flex-1 bg-transparent text-sm outline-none"
            />
          </label>
        </div>

        {list.length > 0 ? (
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => (
              <ConsultationCard key={c.id} c={c} />
            ))}
          </Stagger>
        ) : (
          <div className="rounded-2xl border border-dashed border-border py-16 text-center">
            <p className="text-sm text-muted-foreground">
              No consultations match your filters.
            </p>
          </div>
        )}
      </div>
    </PageTransition>
  )
}
