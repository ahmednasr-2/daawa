import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { ar } from './ar'
import { I18nContext } from './context'
import { en } from './en'
import {
  DIRECTION,
  LOCALE,
  type Dictionary,
  type I18nValue,
  type Language,
  type LocalizedText,
} from './types'

const DICTIONARIES: Record<Language, Dictionary> = { en, ar }
const STORAGE_KEY = 'daawa:language'

function readStoredLanguage(): Language {
  if (typeof window === 'undefined') return 'en'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    // Private browsing can throw on access; the default is fine.
  }
  return window.navigator.language.startsWith('ar') ? 'ar' : 'en'
}

interface I18nProviderProps {
  children: ReactNode
  /** Overrides the stored preference — used when rendering outside a browser. */
  initialLanguage?: Language
}

export function I18nProvider({ children, initialLanguage }: I18nProviderProps) {
  const [language, setLanguageState] = useState<Language>(
    () => initialLanguage ?? readStoredLanguage(),
  )

  const direction = DIRECTION[language]

  // The document element carries both, so CSS can select on either.
  useEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    root.lang = language
    root.dir = direction
  }, [language, direction])

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Preference simply will not persist.
    }
  }, [])

  const value = useMemo<I18nValue>(() => {
    const t = DICTIONARIES[language]
    const other: Language = language === 'en' ? 'ar' : 'en'

    return {
      language,
      direction,
      locale: LOCALE[language],
      t,
      setLanguage,
      toggleLanguage: () => setLanguage(other),
      localize: (text?: LocalizedText) =>
        text ? (text[language] || text[other] || '') : '',
    }
  }, [language, direction, setLanguage])

  return <I18nContext value={value}>{children}</I18nContext>
}
