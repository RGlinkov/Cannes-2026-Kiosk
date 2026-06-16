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
  isParallel?: boolean|undefined;
  location?: string|undefined,
  subEventId?: number|undefined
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

export interface Country {
  id: number;
  name: string;
  isoCode: string;
}

export interface EventType {
  id: number;
  name: string;
}

export interface Event {
  id: number;
  name: string;
  type: EventType;
  eventTypeId: number;
  logoImageUrl: string;
  pressReleaseUrl: string | null;
  accentColour: string | null;
  place?: string;
  country: Country;
  isActive: boolean;
  slogan: string | null;
  sponsorName: string | null,
  sponsorLogoImageUrl: string | null,
  sponsorLink: string | null,

  showImages: boolean;
  showVideos: boolean;

  startDate: Date;
  startTime: string | null;
  endDate?: Date;
  sections: EventSection[];

  useSimpleRegistration: boolean;
  latitude?: number | null;
  longitude?: number | null;
}