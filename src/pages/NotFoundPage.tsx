import { Link } from 'react-router'

import { Seal } from '@/components/brand/Seal'
import { Ornament } from '@/components/invitation/Ornament'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n/useI18n'

/**
 * A missing invitation is still an invitation-shaped moment, so it keeps the
 * card's manners rather than dropping the visitor onto a bare error page.
 */
export function NotFoundPage() {
  const { t, language } = useI18n()

  return (
    <main className="grain flex min-h-dvh flex-col items-center justify-center gap-6 bg-paper px-6 py-20 text-center">
      <Seal initials={language === 'ar' ? 'د' : 'D'} size={56} />
      <Ornament id="rule" width={120} />
      <h1 className="font-display text-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] leading-tight text-ink">
        {t.invitation.notFoundTitle}
      </h1>
      <p className="max-w-sm text-[1.0625rem] leading-relaxed text-ink-soft">
        {t.invitation.notFoundBody}
      </p>
      <Button asChild size="lg" className="mt-2">
        <Link to="/">{t.invitation.notFoundCta}</Link>
      </Button>
    </main>
  )
}
