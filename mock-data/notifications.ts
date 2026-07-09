import type { Citizen, CivicNotification } from '@/lib/types'

export const notifications: CivicNotification[] = [
  {
    id: 'n1',
    type: 'invitation',
    title: 'You are invited to a consultation',
    body: 'Shivpur Gram Panchayat wants your view on the 24x7 Piped Water Supply Scheme. Voting closes 14 July.',
    time: '2 hours ago',
    read: false,
    consultationId: 'c-water-2025',
  },
  {
    id: 'n2',
    type: 'reminder',
    title: 'Reminder: 3 days left to participate',
    body: 'Your ward has not yet recorded your view on the Rooftop Solar proposal. Every eligible voice counts.',
    time: 'Yesterday',
    read: false,
    consultationId: 'c-solar-2025',
  },
  {
    id: 'n3',
    type: 'decision',
    title: 'Decision published: Waste Segregation',
    body: 'The Gram Panchayat has published its decision. BPL households are exempt from the collection fee.',
    time: '2 days ago',
    read: true,
    decisionId: 'd-waste-2025',
    consultationId: 'c-waste-2025',
  },
  {
    id: 'n4',
    type: 'representation',
    title: 'Representation campaign: Sector 7',
    body: 'Participation from Sector 7 is below 40%. Help your neighbourhood be heard on the water scheme.',
    time: '3 days ago',
    read: true,
    consultationId: 'c-water-2025',
  },
  {
    id: 'n5',
    type: 'decision',
    title: 'Decision published: Evening Feeder Bus',
    body: 'Approved on a six-month pilot at a flat ₹12 fare. Thank you for participating.',
    time: '1 week ago',
    read: true,
    decisionId: 'd-bus-2025',
    consultationId: 'c-bus-2025',
  },
]

export const citizen: Citizen = {
  pseudonym: 'Blue Peacock 42',
  jurisdictionId: 'gp-shivpur',
  preferredLanguage: 'मराठी',
  preferredChannel: 'web',
  participationCount: 14,
  memberSince: 'Jan 2025',
}
