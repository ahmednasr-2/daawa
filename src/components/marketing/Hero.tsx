import { Link } from 'react-router'

import { InvitationCard } from '@/components/invitation/InvitationCard'
import { Button } from '@/components/ui/button'
import { featuredInvitation } from '@/data/invitations'
import { useI18n } from '@/i18n/useI18n'
import { prettyInviteUrl } from '@/lib/share'

/**
 * The card is drawn out of the panel above it — a Daawa leaving its envelope.
 * It is the real renderer with a live countdown, not a picture of one, which
 * is the whole claim the page is making.
 */
export function Hero() {
  const { t } = useI18n()
  const invitation = featuredInvitation()

  const facts = [t.hero.factOneLink, t.hero.factNoApp, t.hero.factBothScripts]

  return (
    <section className="relative overflow-hidden pb-16 sm:pb-24">
      <div className="grain border-b border-sand bg-linen px-5 pt-14 pb-40 sm:px-8 sm:pt-20 sm:pb-56">
        <div className="mx-auto flex max-w-3xl animate-rise flex-col items-center gap-6 text-center">
          <span className="eyebrow rule-through w-full max-w-xs justify-center text-gold-ink">
            {t.hero.eyebrow}
          </span>

          <h1 className="font-display text-[clamp(2.375rem,1.4rem+4.2vw,4.5rem)] leading-[1.03] font-normal tracking-[-0.025em] text-ink">
            {t.hero.title}
          </h1>

          <p className="max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
            {t.hero.body}
          </p>
        </div>
      </div>

      {/* Pulled up over the panel edge. */}
      <div className="relative z-10 -mt-32 px-5 sm:-mt-44 sm:px-8">
        <div className="mx-auto flex max-w-[19rem] flex-col gap-5 sm:max-w-[21rem]">
          <InvitationCard invitation={invitation} showCountdown caption={false} eager />
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-7 px-5 sm:px-8">
        <p className="flex flex-col items-center gap-2 text-center">
          <span className="eyebrow text-ink-muted">{t.hero.linkLabel}</span>
          <span
            dir="ltr"
            className="font-body text-[0.9375rem] text-ink underline decoration-gold decoration-1 underline-offset-[6px]"
          >
            {prettyInviteUrl(invitation.slug)}
          </span>
        </p>

        <div className="flex w-full max-w-md flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg" className="sm:min-w-56">
            <Link to="/create">{t.hero.primaryCta}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#designs">{t.hero.secondaryCta}</a>
          </Button>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-sand pt-6 text-center sm:gap-x-10">
          {facts.map((fact) => (
            <li key={fact} className="eyebrow text-ink-muted">
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
