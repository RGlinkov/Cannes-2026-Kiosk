// Local copies of the entity types used by the kiosk
// (standalone equivalent of @/servises/types in the main site).

export interface Speaker {
  fullName: string
  company?: string
  position?: string
  country?: string
  avatarUrl?: string
  linkedInUrl?: string
  www?: string
}

export interface Partner {
  name: string
  type: string
  companyUrl?: string
  logoUrl?: string
}

export interface EventSlotGroup {
  name: string
  title?: string
  timePeriod?: string
}

export interface EventSlot {
  name: string
  startTime?: string
  endTime?: string
  type?: string
  description?: string
  speakers?: Speaker[]
  moderators?: Speaker[]
  show?: Speaker[]
  sponsors?: Partner[]
  group?: EventSlotGroup
  isParallel?: boolean
}

export interface EventSection {
  id: number
  name: string
  title?: string
  date?: Date
  isVip?: boolean
  location?: string
  slots?: EventSlot[]
  groups?: EventSlotGroup[]
}
