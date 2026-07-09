export type Role = 'citizen' | 'official' | 'admin'

export type Channel = 'web' | 'voice' | 'sms' | 'ivr'

export type Language =
  | 'English'
  | 'हिन्दी'
  | 'मराठी'
  | 'বাংলা'
  | 'தமிழ்'
  | 'తెలుగు'
  | 'ಕನ್ನಡ'

export type ConsultationStatus = 'open' | 'upcoming' | 'closed' | 'published'

export interface Jurisdiction {
  id: string
  name: string
  type: 'Gram Panchayat' | 'Ward Sabha' | 'Block Panchayat' | 'Zilla Parishad'
  district: string
  state: string
  eligibleVoters: number
}

export interface Statement {
  id: string
  text: string
  author: string // pseudonym only — never real identity
  channel: Channel
  agree: number
  disagree: number
  neutral: number
}

export interface Cluster {
  id: string
  label: string
  summary: string
  share: number // percentage of participants
  sentiment: 'support' | 'oppose' | 'conditional'
  representativeStatements: string[]
  sourceCount: number
}

export interface Consultation {
  id: string
  title: string
  summary: string
  objective: string
  status: ConsultationStatus
  jurisdictionId: string
  channels: Channel[]
  languages: Language[]
  startDate: string
  endDate: string
  participants: number
  target: number
  category: string
  statements: Statement[]
  decisionId?: string
}

export interface Decision {
  id: string
  consultationId: string
  title: string
  outcome: string
  rationale: string
  aiSummary: string
  participation: number
  legitimacyScore: number
  publishedDate: string
  officialName: string
  officialTitle: string
  auditHash: string
}

export type NotificationType =
  | 'invitation'
  | 'reminder'
  | 'decision'
  | 'representation'

export interface CivicNotification {
  id: string
  type: NotificationType
  title: string
  body: string
  time: string
  read: boolean
  consultationId?: string
  decisionId?: string
}

export interface Citizen {
  pseudonym: string
  jurisdictionId: string
  preferredLanguage: Language
  preferredChannel: Channel
  participationCount: number
  memberSince: string
}

export interface RepresentationSegment {
  label: string
  eligible: number
  participated: number
}

export interface HeatmapCell {
  ward: string
  participation: number // percentage
  voters: number
}
