import { Countdown } from './Countdown'
import { EventDetails } from './EventDetails'
import { Gallery } from './Gallery'
import { InvitationCover } from './InvitationCover'
import { InvitationSection } from './InvitationSection'
import { InvitationSurface } from './InvitationSurface'
import { Ornament } from './Ornament'
import { RsvpForm } from './RsvpForm'
import { ShareBar } from './ShareBar'
import { Timeline } from './Timeline'
import { Seal } from '@/components/brand/Seal'
import { getTemplate } from '@/data/templates'
import { useI18n } from '@/i18n/useI18n'
import { joinNames } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Invitation } from '@/types/invitation'

interface InvitationViewProps {
  invitation: Invitation
  /**
   * `page` is the real thing. `demo` drops the share bar but stays fully
   * interactive, so the example on the landing page can be tried. `builder`
   * additionally refuses replies — a preview must not collect them.
   */
  mode?: 'page' | 'demo' | 'builder'
  className?: string
}

export function InvitationView({
  invitation,
  mode = 'page',
  className,
}: InvitationViewProps) {
  const { t, localize, language } = useI18n()
  const template = getTemplate(invitation.templateId)
  const isPage = mode === 'page'

  const initials = [
    localize(invitation.couple.partnerA).charAt(0),
    localize(invitation.couple.partnerB).charAt(0),
  ].join('')

  return (
    <InvitationSurface template={template} className={cn('min-h-full', className)}>
      <InvitationCover
        invitation={invitation}
        template={template}
        eager={isPage}
        heading={isPage ? 'h1' : 'p'}
      />

      <section
        aria-label={t.invitation.countdownTitle}
        className="border-y border-iv-rule bg-iv-surface px-6 py-8"
      >
        <div className="mx-auto w-full max-w-lg">
          <p className="eyebrow mb-5 text-center text-iv-accent">
            {t.invitation.countdownTitle}
          </p>
          <Countdown date={invitation.date} />
        </div>
      </section>

      {invitation.story && (
        <InvitationSection eyebrow={t.invitation.ourStory} title={undefined}>
          <p className="text-center font-invite text-[1.125rem] leading-[1.9] text-iv-ink sm:text-[1.25rem]">
            {localize(invitation.story)}
          </p>
        </InvitationSection>
      )}

      <InvitationSection
        band
        eyebrow={t.invitation.details}
        title={localize(invitation.venue.name)}
      >
        <EventDetails invitation={invitation} />
      </InvitationSection>

      {invitation.schedule.length > 0 && (
        <InvitationSection eyebrow={t.invitation.schedule} title={t.invitation.theDay}>
          <Timeline events={invitation.schedule} />
        </InvitationSection>
      )}

      {invitation.gallery.length > 0 && (
        <InvitationSection band eyebrow={t.invitation.gallery} title={undefined}>
          <Gallery photos={invitation.gallery} />
        </InvitationSection>
      )}

      {invitation.rsvp.enabled && (
        <InvitationSection eyebrow="RSVP" title={t.rsvp.title}>
          <RsvpForm invitation={invitation} readOnly={mode === 'builder'} />
        </InvitationSection>
      )}

      <footer className="flex flex-col items-center gap-4 border-t border-iv-rule px-6 py-14 text-center">
        <Ornament id={template.ornament} width={110} />
        <p className="eyebrow text-iv-ink-muted">{t.invitation.withLove}</p>
        <p className="font-invite text-2xl text-iv-ink">
          {joinNames(
            localize(invitation.couple.partnerA),
            localize(invitation.couple.partnerB),
            language,
          )}
        </p>
        <Seal initials={initials} size={52} tone="current" className="text-iv-accent" />
      </footer>

      {isPage && <ShareBar invitation={invitation} />}
    </InvitationSurface>
  )
}
