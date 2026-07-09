import type { Decision } from '@/lib/types'

export const decisions: Decision[] = [
  {
    id: 'd-waste-2025',
    consultationId: 'c-waste-2025',
    title: 'Door-to-Door Waste Segregation & Composting — Approved',
    outcome:
      'Approved with modification. Mandatory wet/dry segregation begins 1 August 2026. The collection fee is set at ₹40/month, waived for all below-poverty-line households, who will also receive free compost bins.',
    rationale:
      'A clear majority (78%) supported segregation. The AI consensus surfaced a strong, cross-channel demand to protect low-income families from the fee. The Gram Panchayat has adopted this minority-protective condition to keep the programme equitable.',
    aiSummary:
      '3,120 participants across web, IVR and SMS. Consensus favoured segregation; the dominant conditional cluster requested fee relief for BPL homes, which has been incorporated.',
    participation: 97,
    legitimacyScore: 92,
    publishedDate: '2026-05-06',
    officialName: 'Smt. Anjali Deshmukh',
    officialTitle: 'Sarpanch, Shivpur Gram Panchayat',
    auditHash: '0xA71F·9C2D·4E88·B013·SEG26',
  },
  {
    id: 'd-bus-2025',
    consultationId: 'c-bus-2025',
    title: 'Evening Feeder Bus Service — Approved',
    outcome:
      'Approved. Two evening feeder buses will run between 6 PM and 11 PM on a 20-minute frequency at a flat fare of ₹12, starting 15 May 2026, on a six-month pilot.',
    rationale:
      'The proposal drew record participation (101% of target). Safety for women commuters and last-mile metro connectivity emerged as the strongest themes. A flat, affordable fare was preferred over distance-based pricing.',
    aiSummary:
      '5,040 participants. Consensus strongly in favour; primary drivers were commuter safety and affordability. Minority concern about route coverage will be reviewed at the pilot midpoint.',
    participation: 101,
    legitimacyScore: 95,
    publishedDate: '2026-04-08',
    officialName: 'Shri. Ramesh Patil',
    officialTitle: 'Ward Officer, Kothrud Ward Sabha No. 12',
    auditHash: '0xF39B·1A7E·77C4·D920·BUS26',
  },
]

export function getDecision(id: string) {
  return decisions.find((d) => d.id === id)
}

export function getDecisionByConsultationId(consultationId: string) {
  return decisions.find((d) => d.consultationId === consultationId)
}
