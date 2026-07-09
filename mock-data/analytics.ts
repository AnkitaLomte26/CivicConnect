import type { HeatmapCell, RepresentationSegment } from '@/lib/types'

// Daily participation trend for the active water consultation
export const participationTrend = [
  { day: 'Jun 22', web: 120, ivr: 40, sms: 60, voice: 10 },
  { day: 'Jun 25', web: 280, ivr: 110, sms: 140, voice: 30 },
  { day: 'Jun 28', web: 410, ivr: 190, sms: 210, voice: 55 },
  { day: 'Jul 01', web: 560, ivr: 260, sms: 300, voice: 80 },
  { day: 'Jul 04', web: 690, ivr: 340, sms: 360, voice: 110 },
  { day: 'Jul 07', web: 820, ivr: 420, sms: 430, voice: 140 },
  { day: 'Jul 10', web: 940, ivr: 500, sms: 500, voice: 170 },
]

export const channelSplit = [
  { name: 'Web / App', value: 940, key: 'web' },
  { name: 'IVR Call', value: 500, key: 'ivr' },
  { name: 'SMS', value: 500, key: 'sms' },
  { name: 'Voice Note', value: 200, key: 'voice' },
]

export const wardHeatmap: HeatmapCell[] = [
  { ward: 'Sector 1', participation: 82, voters: 640 },
  { ward: 'Sector 2', participation: 74, voters: 580 },
  { ward: 'Sector 3', participation: 68, voters: 610 },
  { ward: 'Sector 4', participation: 91, voters: 720 },
  { ward: 'Sector 5', participation: 55, voters: 530 },
  { ward: 'Sector 6', participation: 47, voters: 490 },
  { ward: 'Sector 7', participation: 34, voters: 560 },
  { ward: 'Sector 8', participation: 61, voters: 690 },
]

export const genderRepresentation: RepresentationSegment[] = [
  { label: 'Women', eligible: 2360, participated: 980 },
  { label: 'Men', eligible: 2410, participated: 1120 },
  { label: 'Other', eligible: 50, participated: 40 },
]

export const ageRepresentation: RepresentationSegment[] = [
  { label: '18–29', eligible: 1180, participated: 610 },
  { label: '30–44', eligible: 1520, participated: 820 },
  { label: '45–59', eligible: 1240, participated: 520 },
  { label: '60+', eligible: 880, participated: 190 },
]

export interface IntegrityAlert {
  id: string
  severity: 'low' | 'medium' | 'high'
  title: string
  detail: string
}

export const integrityAlerts: IntegrityAlert[] = [
  {
    id: 'ia1',
    severity: 'low',
    title: 'Duplicate-device pattern flagged',
    detail: '12 submissions from one device fingerprint were de-duplicated to a single verified voice.',
  },
  {
    id: 'ia2',
    severity: 'medium',
    title: 'Unusual IVR call spike',
    detail: 'A 3x spike in IVR calls from one exchange was reviewed; all passed one-person-one-voice checks.',
  },
]

// AI-detected representation gaps
export const representationAlerts = [
  {
    id: 'ra1',
    severity: 'high' as const,
    segment: 'Sector 7',
    detail: 'Participation at 34% — 21 points below jurisdiction average. Auto-launch reminder campaign?',
  },
  {
    id: 'ra2',
    severity: 'medium' as const,
    segment: 'Age 60+',
    detail: 'Only 22% of senior citizens participated. Consider an assisted IVR outreach.',
  },
]
