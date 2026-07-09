import type { Cluster, Consultation } from '@/lib/types'

export const consultations: Consultation[] = [
  {
    id: 'c-water-2025',
    title: '24x7 Piped Water Supply Scheme for Shivpur',
    summary:
      'Proposal to move from tanker-based supply to a metered 24x7 piped water network funded under the Jal Jeevan Mission, with a nominal monthly household tariff.',
    objective:
      'Decide whether the Gram Panchayat should approve the metered piped water scheme and the proposed tariff structure of ₹90/month per household.',
    status: 'open',
    jurisdictionId: 'gp-shivpur',
    channels: ['web', 'ivr', 'sms', 'voice'],
    languages: ['English', 'हिन्दी', 'मराठी'],
    startDate: '2026-06-22',
    endDate: '2026-07-14',
    participants: 2140,
    target: 2900,
    category: 'Water & Sanitation',
    statements: [
      {
        id: 's1',
        text: 'Metered supply is fair — pay for what you use. Tankers are unreliable in summer.',
        author: 'Resident · Sector 4',
        channel: 'web',
        agree: 1284,
        disagree: 210,
        neutral: 96,
      },
      {
        id: 's2',
        text: '₹90 is too high for daily-wage families. Please keep the first 7,000 litres free.',
        author: 'Resident · Sector 7',
        channel: 'ivr',
        agree: 980,
        disagree: 340,
        neutral: 120,
      },
      {
        id: 's3',
        text: 'Approve it, but repair the existing pipeline leaks first before charging tariffs.',
        author: 'Resident · Sector 2',
        channel: 'sms',
        agree: 1120,
        disagree: 150,
        neutral: 210,
      },
    ],
  },
  {
    id: 'c-solar-2025',
    title: 'Rooftop Solar on Panchayat Buildings & Streetlights',
    summary:
      'Install 120 kW of rooftop solar across the school, health sub-centre and panchayat office, and convert 340 streetlights to solar LED.',
    objective:
      'Approve the capital plan and choose between a CAPEX purchase model or a RESCO (pay-per-unit) model with no upfront cost.',
    status: 'open',
    jurisdictionId: 'ws-kothrud-12',
    channels: ['web', 'sms', 'ivr'],
    languages: ['English', 'हिन्दी', 'मराठी'],
    startDate: '2026-06-28',
    endDate: '2026-07-20',
    participants: 3980,
    target: 5200,
    category: 'Energy & Environment',
    statements: [
      {
        id: 's1',
        text: 'RESCO model is smarter — no burden on panchayat funds and maintenance is included.',
        author: 'Resident · Block C',
        channel: 'web',
        agree: 2210,
        disagree: 320,
        neutral: 180,
      },
      {
        id: 's2',
        text: 'Solar streetlights will help women feel safer walking home after evening shifts.',
        author: 'Resident · Block A',
        channel: 'ivr',
        agree: 2650,
        disagree: 90,
        neutral: 110,
      },
    ],
  },
  {
    id: 'c-market-2025',
    title: 'Weekly Farmers Market at Nandgaon Chowk',
    summary:
      'Designate the chowk as a car-free weekly farmers market every Sunday to give local growers direct access to buyers.',
    objective:
      'Decide whether to pilot the market for three months and how to handle parking and sanitation.',
    status: 'upcoming',
    jurisdictionId: 'gp-nandgaon',
    channels: ['web', 'sms'],
    languages: ['English', 'हिन्दी', 'मराठी'],
    startDate: '2026-07-18',
    endDate: '2026-08-05',
    participants: 0,
    target: 1800,
    category: 'Livelihoods',
    statements: [],
  },
  {
    id: 'c-waste-2025',
    title: 'Door-to-Door Waste Segregation & Composting',
    summary:
      'Introduce mandatory wet/dry waste segregation with a decentralised composting unit and a modest user fee for collection.',
    objective:
      'Approve the segregation programme and the ₹40/month collection fee.',
    status: 'published',
    jurisdictionId: 'gp-shivpur',
    channels: ['web', 'ivr', 'sms'],
    languages: ['English', 'हिन्दी', 'मराठी'],
    startDate: '2026-04-10',
    endDate: '2026-05-02',
    participants: 3120,
    target: 3200,
    category: 'Water & Sanitation',
    decisionId: 'd-waste-2025',
    statements: [
      {
        id: 's1',
        text: 'Segregation is overdue. Please give free compost bins to below-poverty-line homes.',
        author: 'Resident · Sector 1',
        channel: 'web',
        agree: 2410,
        disagree: 180,
        neutral: 90,
      },
    ],
  },
  {
    id: 'c-bus-2025',
    title: 'Evening Feeder Bus Service to Metro Station',
    summary:
      'Add two evening feeder buses connecting the ward to the nearest metro station between 6 PM and 11 PM.',
    objective:
      'Decide whether to fund the feeder service and set the flat fare.',
    status: 'published',
    jurisdictionId: 'ws-kothrud-12',
    channels: ['web', 'sms', 'ivr'],
    languages: ['English', 'हिन्दी', 'मराठी'],
    startDate: '2026-03-15',
    endDate: '2026-04-05',
    participants: 5040,
    target: 5000,
    category: 'Transport',
    decisionId: 'd-bus-2025',
    statements: [],
  },
]

export const clusters: Record<string, Cluster[]> = {
  'c-water-2025': [
    {
      id: 'cl1',
      label: 'Support metered supply',
      summary:
        'Residents broadly welcome reliable 24x7 water and accept metering as a fair, usage-based approach that ends summer tanker shortages.',
      share: 58,
      sentiment: 'support',
      representativeStatements: [
        'Pay for what you use — this is fair.',
        'Tankers fail us every summer; piped supply is overdue.',
      ],
      sourceCount: 1242,
    },
    {
      id: 'cl2',
      label: 'Approve with a free basic slab',
      summary:
        'A large conditional group supports the scheme only if a lifeline slab (first 7,000 litres) stays free for low-income households.',
      share: 27,
      sentiment: 'conditional',
      representativeStatements: [
        'Keep the first 7,000 litres free for daily-wage families.',
        'Cap the tariff for BPL homes.',
      ],
      sourceCount: 578,
    },
    {
      id: 'cl3',
      label: 'Fix leaks before charging',
      summary:
        'A minority insists that existing pipeline leaks and non-revenue water be fixed before any tariff is levied.',
      share: 15,
      sentiment: 'oppose',
      representativeStatements: [
        'Repair leaks first, then charge.',
        'No new fees until the old network is audited.',
      ],
      sourceCount: 320,
    },
  ],
}

export function getConsultation(id: string) {
  return consultations.find((c) => c.id === id)
}

export function getClusters(consultationId: string): Cluster[] {
  return clusters[consultationId] ?? []
}
