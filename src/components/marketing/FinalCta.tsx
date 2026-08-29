import { Link } from 'react-router'

import { Container } from '@/components/layout/Container'
import { Seal } from '@/components/brand/Seal'
import { Button } from '@/components/ui/button'
import { featuredInvitation } from '@/data/invitations'
import { useI18n } from '@/i18n/useI18n'
import { invitePath } from '@/lib/share'

/**
 * The page's only dark band, kept for the last word so the ending lands.
 */
export function FinalCta() {
  const { t, language } = useI18n()
  const invitation = featuredInvitation()

  return (
    <section className="grain bg-ink py-24 text-paper sm:py-32">
      <Container width="narrow">
        <div className="flex flex-col items-center gap-8 text-center">
          <Seal
            initials={language === 'ar' ? 'د' : 'D'}
            size={56}
            tone="current"
            className="text-gold"
          />

          <h2 className="font-display text-[clamp(2rem,1.3rem+3vw,3.5rem)] leading-[1.08] font-normal tracking-[-0.02em] text-paper">
            {t.finalCta.title}
          </h2>

          <p className="max-w-md text-[1.0625rem] leading-relaxed text-paper/65">
            {t.finalCta.body}
          </p>

          <div className="flex w-full max-w-md flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-paper text-ink hover:bg-paper/90 after:border-ink/15 sm:min-w-52"
            >
              <Link to="/create">{t.finalCta.cta}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-paper/30 text-paper hover:border-paper hover:bg-paper/10 hover:text-paper"
            >
              <Link to={invitePath(invitation.slug)}>{t.finalCta.secondary}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
