import type { Language, LocalizedText } from '@/i18n/types'

export type TemplateId = 'minimal' | 'romantic' | 'modern' | 'andalus' | 'luxe'

/** How the opening panel of an invitation is arranged. */
export type CoverVariant = 'centered' | 'arch' | 'split' | 'framed'

/** The one decorative motif a template is allowed. */
export type OrnamentId = 'none' | 'sprig' | 'girih' | 'rule'

/** Which face a template sets its couple names in. */
export type DisplayFace = 'invite' | 'display' | 'body'

export interface TemplatePalette {
  /** The card's own ground. */
  paper: string
  /** A second surface for banded sections. */
  surface: string
  /** Body and heading colour on `paper`. */
  ink: string
  /** Secondary text. */
  inkMuted: string
  /** Hairlines and small caps. */
  accent: string
  /** Borders. */
  rule: string
}

export interface InvitationTemplate {
  id: TemplateId
  name: LocalizedText
  /** One line on what the design is for, shown on the showcase card. */
  note: LocalizedText
  palette: TemplatePalette
  cover: CoverVariant
  ornament: OrnamentId
  /** Couple names are the loudest type on the card, so the face is per-template. */
  nameFace: DisplayFace
  /** Names set in caps with wide tracking, rather than upper-and-lower. */
  nameCaps: boolean
  nameItalic: boolean
  /** Dark templates need light UI chrome on top of them. */
  isDark: boolean
}

export interface ImageRef {
  /** Absolute URL. Unsplash for the demo library, any URL from the builder. */
  url: string
  /** Required — every image on a Daawa is described. */
  alt: LocalizedText
}

export interface ScheduleEvent {
  id: string
  /** "19:30" — kept as wall-clock text, since venues run on local time. */
  time: string
  title: LocalizedText
  detail?: LocalizedText
}

export interface Venue {
  name: LocalizedText
  address: LocalizedText
  city: LocalizedText
  /** A Google Maps link. Falls back to a search on the venue name. */
  mapsUrl?: string
}

export type MealPreference = 'any' | 'vegetarian' | 'fish' | 'chicken'

export interface RsvpSettings {
  enabled: boolean
  /** ISO date. Replies close after it. */
  deadline: string
  allowPlusOnes: boolean
  maxGuests: number
  askMealPreference: boolean
  contactPhone?: string
}

export interface Invitation {
  slug: string
  templateId: TemplateId
  /** The language the couple wrote in, used when a guest's own is missing. */
  primaryLanguage: Language
  couple: {
    partnerA: LocalizedText
    partnerB: LocalizedText
  }
  hosts: LocalizedText
  message: LocalizedText
  story?: LocalizedText
  /** ISO datetime, including the start time. */
  date: string
  venue: Venue
  dressCode?: LocalizedText
  cover: ImageRef
  gallery: ImageRef[]
  schedule: ScheduleEvent[]
  rsvp: RsvpSettings
}

/** What a guest sends back. Held in memory for now. */
export interface RsvpReply {
  name: string
  phone?: string
  attending: boolean
  guests: number
  meal?: MealPreference
  note?: string
}
