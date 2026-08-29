/**
 * All formatting goes through Intl, which is what makes Arabic feel native:
 * ar-EG yields Arabic-Indic numerals and Arabic month names for free.
 */
import type { Language } from '@/i18n/types'
import { LOCALE } from '@/i18n/types'

export interface DateParts {
  weekday: string
  day: string
  month: string
  year: string
  time: string
}

function partsOf(date: Date, locale: string): DateParts {
  const dtf = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const parts = dtf.formatToParts(date)
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ''

  return {
    weekday: pick('weekday'),
    day: pick('day'),
    month: pick('month'),
    year: pick('year'),
    time: new Intl.DateTimeFormat(locale, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(date),
  }
}

export function dateParts(iso: string, language: Language): DateParts {
  return partsOf(new Date(iso), LOCALE[language])
}

/** "Friday, 25 September 2026" — "الجمعة، ٢٥ سبتمبر ٢٠٢٦" */
export function formatFullDate(iso: string, language: Language): string {
  const p = dateParts(iso, language)
  const comma = language === 'ar' ? '، ' : ', '
  return `${p.weekday}${comma}${p.day} ${p.month} ${p.year}`
}

/** "25 September 2026" — no weekday. */
export function formatDate(iso: string, language: Language): string {
  const p = dateParts(iso, language)
  return `${p.day} ${p.month} ${p.year}`
}

/** "25.09.26" for compact card corners. */
export function formatNumericDate(iso: string, language: Language): string {
  return new Intl.DateTimeFormat(LOCALE[language], {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
  }).format(new Date(iso))
}

export function formatTime(iso: string, language: Language): string {
  return dateParts(iso, language).time
}

export function formatNumber(value: number, language: Language): string {
  return new Intl.NumberFormat(LOCALE[language]).format(value)
}

/** Zero-padded, in the locale's own numerals. */
export function formatPadded(value: number, language: Language): string {
  return new Intl.NumberFormat(LOCALE[language], {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(Math.max(0, value))
}

export function formatCurrency(
  amount: number,
  language: Language,
  currency = 'USD',
): string {
  return new Intl.NumberFormat(LOCALE[language], {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Replaces {token} placeholders in dictionary strings. */
export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}

/** Joins two names with the language's own conjunction. */
export function joinNames(a: string, b: string, language: Language): string {
  return language === 'ar' ? `${a} و${b}` : `${a} & ${b}`
}

/** Turns "Ahmed" and "Sara" into "ahmed-and-sara". */
export function toSlug(a: string, b: string): string {
  const clean = (value: string) =>
    value
      .trim()
      .toLowerCase()
      .normalize('NFKD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
      .replace(/^-+|-+$/g, '')

  const parts = [clean(a), clean(b)].filter(Boolean)
  return parts.length === 2 ? `${parts[0]}-and-${parts[1]}` : (parts[0] ?? '')
}
