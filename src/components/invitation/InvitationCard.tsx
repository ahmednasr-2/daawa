import { Link } from 'react-router'

import { Countdown } from './Countdown'
import { InvitationCover } from './InvitationCover'
import { InvitationSurface } from './InvitationSurface'
import { getTemplate } from '@/data/templates'
import { useI18n } from '@/i18n/useI18n'
import { invitePath, prettyInviteUrl } from '@/lib/share'
import { cn } from '@/lib/utils'
import type { Invitation } from '@/types/invitation'

interface InvitationCardProps {
  invitation: Invitation
  className?: string
  /** Adds the ticking strip at the foot — used for the hero card. */
  showCountdown?: boolean
  /** The hero shows the card alone; the showcase names the design beneath it. */
  caption?: boolean
  eager?: boolean
}

/**
 * The showcase face: a real cover rendered small, not a screenshot. Container
 * queries let the same cover set its own type at card scale.
 */
export function InvitationCard({
  invitation,
  className,
  showCountdown = false,
  caption = true,
  eager = false,
}: InvitationCardProps) {
  const { t, localize } = useI18n()
  const template = getTemplate(invitation.templateId)

  return (
    <article className={cn('group flex flex-col gap-3', className)}>
      <Link
        to={invitePath(invitation.slug)}
        className="block rounded-xs outline-offset-4"
        aria-label={`${localize(template.name)} — ${t.showcase.previewFull}`}
      >
        <InvitationSurface
          template={template}
          style={{ containerType: 'inline-size' }}
          className={cn(
            'relative flex aspect-[3/4] flex-col overflow-hidden border border-sand',
            'shadow-[0_2px_10px_-6px_rgba(28,26,23,0.3)] transition-shadow duration-500',
            'group-hover:shadow-[0_18px_44px_-20px_rgba(28,26,23,0.45)]',
          )}
        >
          <div className="flex min-h-0 flex-1 flex-col">
            <InvitationCover
              invitation={invitation}
              template={template}
              size="card"
              heading="p"
              eager={eager}
            />
          </div>

          {showCountdown && (
            <div className="border-t border-iv-rule bg-iv-surface px-3 py-2.5">
              <Countdown date={invitation.date} size="card" />
            </div>
          )}
        </InvitationSurface>
      </Link>

      {caption && (
        <>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-[1.0625rem] text-ink">
          {localize(template.name)}
        </h3>
        <span className="font-body text-[0.6875rem] text-ink-muted">
          {prettyInviteUrl(invitation.slug)}
        </span>
      </div>
      <p className="text-[0.875rem] leading-relaxed text-ink-soft">
        {localize(template.note)}
      </p>
        </>
      )}
    </article>
  )
}
