import type { Jurisdiction } from '@/lib/types'

export const jurisdictions: Jurisdiction[] = [
  {
    id: 'gp-shivpur',
    name: 'Shivpur Gram Panchayat',
    type: 'Gram Panchayat',
    district: 'Pune',
    state: 'Maharashtra',
    eligibleVoters: 4820,
  },
  {
    id: 'ws-kothrud-12',
    name: 'Kothrud Ward Sabha No. 12',
    type: 'Ward Sabha',
    district: 'Pune',
    state: 'Maharashtra',
    eligibleVoters: 9640,
  },
  {
    id: 'gp-nandgaon',
    name: 'Nandgaon Gram Panchayat',
    type: 'Gram Panchayat',
    district: 'Nashik',
    state: 'Maharashtra',
    eligibleVoters: 3110,
  },
  {
    id: 'bp-haveli',
    name: 'Haveli Block Panchayat',
    type: 'Block Panchayat',
    district: 'Pune',
    state: 'Maharashtra',
    eligibleVoters: 58200,
  },
]

export function getJurisdiction(id: string) {
  return jurisdictions.find((j) => j.id === id)
}
