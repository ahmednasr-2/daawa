import { Link } from 'react-router'

import { Seal } from './Seal'
import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  /** Dark surfaces get the mark in paper rather than gold. */
  tone?: 'gold' | 'current'
  size?: 'sm' | 'md'
}

/**
 * Both scripts appear, always — the smaller one names the brand in the
 * language the visitor is not currently reading.
 */
export function Logo({ className, tone = 'gold', size = 'md' }: LogoProps) {
  const { t, language } = useI18n()
  const mark = language === 'ar' ? 'د' : 'D'

  return (
    <Link
      to="/"
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-xs transition-opacity hover:opacity-80',
        className,
      )}
    >
      <Seal
        initials={mark}
        tone={tone}
        size={size === 'sm' ? 28 : 34}
        title={t.brand.name}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display tracking-tight',
            size === 'sm' ? 'text-lg' : 'text-xl',
          )}
        >
          {t.brand.wordmark}
        </span>
        {/* The secondary script is Arabic when reading English, so tracking
            and caps — which break Arabic joins — apply only the other way. */}
        <span
          lang={language === 'ar' ? 'en' : 'ar'}
          className={cn(
            'mt-1 font-body text-gold-ink',
            language === 'ar'
              ? 'text-[0.5625rem] tracking-[0.2em] uppercase'
              : 'text-[0.625rem]',
          )}
        >
          {t.brand.script}
        </span>
      </span>
    </Link>
  )
}
