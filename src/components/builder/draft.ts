import { ar } from '@/i18n/ar'
import { en } from '@/i18n/en'
import type { Language, LocalizedText } from '@/i18n/types'
import type {
  ImageRef,
  Invitation,
  RsvpSettings,
  ScheduleEvent,
  TemplateId,
} from '@/types/invitation'

export type LocalizedField =
  | 'partnerA'
  | 'partnerB'
  | 'hosts'
  | 'message'
  | 'story'
  | 'dressCode'

export type VenueField = 'name' | 'address' | 'city'

export type DraftAction =
  | { type: 'load'; invitation: Invitation }
  | { type: 'reset'; invitation: Invitation }
  | { type: 'setTemplate'; templateId: TemplateId }
  | { type: 'setText'; field: LocalizedField; language: Language; value: string }
  | { type: 'setVenueText'; field: VenueField; language: Language; value: string }
  | { type: 'setVenueMaps'; url: string }
  | { type: 'setDate'; date: string }
  | { type: 'setTime'; time: string }
  | { type: 'setCover'; photo: ImageRef }
  | { type: 'addPhoto'; photo: ImageRef }
  | { type: 'removePhoto'; index: number }
  | { type: 'addEvent'; id: string }
  | { type: 'updateEvent'; id: string; patch: Partial<ScheduleEvent> }
  | { type: 'removeEvent'; id: string }
  | { type: 'setRsvp'; patch: Partial<RsvpSettings> }

/** Empty text is filled in both scripts, so a couple writing one still gets both. */
function writeLocalized(
  current: LocalizedText | undefined,
  language: Language,
  value: string,
): LocalizedText {
  const other: Language = language === 'en' ? 'ar' : 'en'
  const base = current ?? { en: '', ar: '' }
  return {
    ...base,
    [language]: value,
    [other]: base[other]?.trim() ? base[other] : value,
  }
}

/** ISO date and time are kept as strings so no timezone is ever applied. */
export function datePart(iso: string): string {
  return iso.split('T')[0] ?? ''
}

export function timePart(iso: string): string {
  return (iso.split('T')[1] ?? '00:00:00').slice(0, 5)
}

function joinDateTime(date: string, time: string): string {
  return `${date || '2026-01-01'}T${(time || '18:00').slice(0, 5)}:00`
}

export function draftReducer(state: Invitation, action: DraftAction): Invitation {
  switch (action.type) {
    case 'load':
    case 'reset':
      return action.invitation

    case 'setTemplate':
      return { ...state, templateId: action.templateId }

    case 'setText': {
      const { field, language, value } = action
      if (field === 'partnerA' || field === 'partnerB') {
        return {
          ...state,
          couple: {
            ...state.couple,
            [field]: writeLocalized(state.couple[field], language, value),
          },
        }
      }
      return {
        ...state,
        [field]: writeLocalized(state[field], language, value),
      }
    }

    case 'setVenueText':
      return {
        ...state,
        venue: {
          ...state.venue,
          [action.field]: writeLocalized(
            state.venue[action.field],
            action.language,
            action.value,
          ),
        },
      }

    case 'setVenueMaps':
      return {
        ...state,
        venue: { ...state.venue, mapsUrl: action.url.trim() || undefined },
      }

    case 'setDate':
      return { ...state, date: joinDateTime(action.date, timePart(state.date)) }

    case 'setTime':
      return { ...state, date: joinDateTime(datePart(state.date), action.time) }

    case 'setCover':
      return { ...state, cover: action.photo }

    case 'addPhoto':
      return { ...state, gallery: [...state.gallery, action.photo].slice(0, 6) }

    case 'removePhoto':
      return {
        ...state,
        gallery: state.gallery.filter((_, index) => index !== action.index),
      }

    case 'addEvent':
      return {
        ...state,
        schedule: [
          ...state.schedule,
          { id: action.id, time: '19:00', title: { en: '', ar: '' } },
        ],
      }

    case 'updateEvent':
      return {
        ...state,
        schedule: state.schedule.map((event) =>
          event.id === action.id ? { ...event, ...action.patch } : event,
        ),
      }

    case 'removeEvent':
      return {
        ...state,
        schedule: state.schedule.filter((event) => event.id !== action.id),
      }

    case 'setRsvp':
      return { ...state, rsvp: { ...state.rsvp, ...action.patch } }
  }
}

/**
 * A new draft opens with the wording from the brief already in place, so the
 * preview reads as an invitation from the first keystroke rather than as a
 * page of empty slots.
 */
export function createDraft(photo: ImageRef): Invitation {
  return {
    slug: '',
    templateId: 'andalus',
    primaryLanguage: 'en',
    couple: {
      partnerA: { en: '', ar: '' },
      partnerB: { en: '', ar: '' },
    },
    hosts: { en: en.invitation.together, ar: ar.invitation.together },
    message: { en: en.invitation.inviteYou, ar: ar.invitation.inviteYou },
    story: { en: '', ar: '' },
    date: '2027-05-14T18:30:00',
    venue: {
      name: { en: '', ar: '' },
      address: { en: '', ar: '' },
      city: { en: '', ar: '' },
    },
    cover: photo,
    gallery: [],
    schedule: [],
    rsvp: {
      enabled: true,
      deadline: '2027-04-14',
      allowPlusOnes: true,
      maxGuests: 4,
      askMealPreference: false,
    },
  }
}
