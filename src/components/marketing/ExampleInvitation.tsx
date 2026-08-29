import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { InvitationView } from '@/components/invitation/InvitationView'
import { PhonePreview } from '@/components/invitation/PhonePreview'
import { Button } from '@/components/ui/button'
import { featuredInvitation } from '@/data/invitations'
import { useI18n } from '@/i18n/useI18n'
import { formatFullDate, joinNames } from '@/lib/format'
import { invitePath, prettyInviteUrl } from '@/lib/share'

/**
 * The whole invitation, running inside a phone, because that is where nearly
 * every Daawa is opened. Scrollable, so the claim is checkable.
 */
export function ExampleInvitation() {
  const { t, localize, language } = useI18n()
  const invitation = featuredInvitation()

  const couple = joinNames(
    localize(invitation.couple.partnerA),
    localize(invitation.couple.partnerB),
    language,
  )

  const facts = [
    { label: t.invitation.theDay, value: formatFullDate(invitation.date, language) },
    { label: t.invitation.venue, value: localize(invitation.venue.name) },
    { label: t.builder.venue.city, value: localize(invitation.venue.city) },
  ]

  return (
    <section
      id="example"
      className="scroll-mt-20 border-t border-sand bg-linen py-20 sm:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow={t.example.eyebrow}
              title={t.example.title}
              body={t.example.body}
            />

            <dl className="flex flex-col border-t border-sand-deep/60">
              <div className="flex items-baseline justify-between gap-4 border-b border-sand-deep/60 py-3.5">
                <dt className="eyebrow text-ink-muted">{t.brand.name}</dt>
                <dd className="font-display text-[1.0625rem] text-ink">{couple}</dd>
              </div>
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 border-b border-sand-deep/60 py-3.5"
                >
                  <dt className="eyebrow text-ink-muted">{fact.label}</dt>
                  <dd className="text-end text-[0.9375rem] text-ink-soft">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col items-start gap-3">
              <Button asChild size="lg">
                <Link to={invitePath(invitation.slug)}>
                  {t.example.openInvitation}
                  <ArrowRight className="size-4 rtl:-scale-x-100" />
                </Link>
              </Button>
              <span dir="ltr" className="font-body text-[0.8125rem] text-ink-muted">
                {prettyInviteUrl(invitation.slug)}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <PhonePreview label={`${couple} — ${t.brand.name}`}>
              <InvitationView invitation={invitation} mode="demo" />
            </PhonePreview>
            <p className="eyebrow text-ink-muted">{t.example.scrollHint}</p>
          </div>
        </div>
      </Container>
    </section>
  )
}
