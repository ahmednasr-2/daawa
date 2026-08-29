import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'

interface LanguageSwitcherProps {
  className?: string
  tone?: 'ink' | 'paper'
}

/**
 * One button, not a dropdown: there are two languages, and the label is the
 * one you would switch to, written in its own script.
 */
export function LanguageSwitcher({
  className,
  tone = 'ink',
}: LanguageSwitcherProps) {
  const { t, language, toggleLanguage } = useI18n()
  const next = language === 'en' ? 'ar' : 'en'

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      lang={next}
      dir={next === 'ar' ? 'rtl' : 'ltr'}
      className={cn(
        'inline-flex h-9 items-center rounded-xs border px-3 text-[0.8125rem] font-medium transition-colors',
        tone === 'paper'
          ? 'border-paper/25 text-paper/80 hover:border-paper/60 hover:text-paper'
          : 'border-sand-deep text-ink-soft hover:border-ink hover:text-ink',
        className,
      )}
    >
      {t.meta.switchTo}
    </button>
  )
}
