import type { Dictionary } from './en'

export type Language = 'en' | 'ar'
export type Direction = 'ltr' | 'rtl'

/** Every guest-facing string in an invitation exists in both scripts. */
export type LocalizedText = Record<Language, string>

export const LANGUAGES: readonly Language[] = ['en', 'ar']

export const DIRECTION: Record<Language, Direction> = {
  en: 'ltr',
  ar: 'rtl',
}

/** BCP 47 tags. ar-EG gives Arabic-Indic numerals and Levantine month names. */
export const LOCALE: Record<Language, string> = {
  en: 'en-GB',
  ar: 'ar-EG',
}

export interface I18nValue {
  language: Language
  direction: Direction
  locale: string
  t: Dictionary
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
  /** Reads the field for the active language, falling back to the other. */
  localize: (text: LocalizedText | undefined) => string
}

export type { Dictionary }
