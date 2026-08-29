import { CoupleNames } from './CoupleNames'
import { GirihFrame, Ornament } from './Ornament'
import { useI18n } from '@/i18n/useI18n'
import { dateParts, formatFullDate } from '@/lib/format'
import { imageSrcSet, imageUrl } from '@/lib/image'
import { cn } from '@/lib/utils'
import type { Invitation, InvitationTemplate } from '@/types/invitation'

interface InvitationCoverProps {
  invitation: Invitation
  template: InvitationTemplate
  /** `card` is the showcase face; `full` opens the invitation page. */
  size?: 'card' | 'full'
  className?: string
  /** The first image on the page should not be lazy. */
  eager?: boolean
  /** Passed to the couple names — see CoupleNames. */
  heading?: 'h1' | 'p'
}

export function InvitationCover({
  invitation,
  template,
  size = 'full',
  className,
  eager = false,
  heading = 'h1',
}: InvitationCoverProps) {
  const { t, localize, language } = useI18n()
  const isCard = size === 'card'
  const parts = dateParts(invitation.date, language)
  const width = isCard ? 520 : 1200

  const photo = (
    <img
      src={imageUrl(invitation.cover.url, width)}
      srcSet={imageSrcSet(invitation.cover.url, width)}
      alt={localize(invitation.cover.alt)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="h-full w-full object-cover"
    />
  )

  const hosts = (
    <p
      className={cn(
        'eyebrow text-iv-accent',
        isCard && 'text-[0.5rem] ltr:tracking-[0.18em]',
      )}
    >
      {localize(invitation.hosts)}
    </p>
  )

  const message = (
    <p
      className={cn(
        'mx-auto max-w-md text-balance text-iv-ink-muted',
        isCard
          ? 'text-[clamp(0.5rem,2cqw,0.6875rem)] leading-snug'
          : 'text-[0.9375rem] leading-relaxed sm:text-base',
      )}
    >
      {localize(invitation.message)}
    </p>
  )

  const dateLine = (
    <div
      className={cn(
        'flex items-center justify-center gap-3 text-iv-ink',
        isCard ? 'gap-2' : 'gap-4',
      )}
    >
      <span className="h-px w-6 bg-iv-accent/60" aria-hidden="true" />
      <time
        dateTime={invitation.date}
        className={cn(
          'font-invite-body',
          isCard
            ? 'text-[clamp(0.5rem,2cqw,0.6875rem)] tracking-[0.1em]'
            : 'text-[0.8125rem] tracking-[0.18em] uppercase sm:text-sm',
          language === 'ar' && 'tracking-normal normal-case',
        )}
      >
        {isCard
          ? `${parts.day} ${parts.month} ${parts.year}`
          : formatFullDate(invitation.date, language)}
      </time>
      <span className="h-px w-6 bg-iv-accent/60" aria-hidden="true" />
    </div>
  )

  const venueLine = (
    <p
      className={cn(
        'text-iv-ink-muted',
        isCard ? 'text-[clamp(0.45rem,1.8cqw,0.625rem)]' : 'text-sm',
      )}
    >
      {localize(invitation.venue.name)}
      {' · '}
      {localize(invitation.venue.city)}
    </p>
  )

  // ---- centred: type first, photograph beneath ---------------------------
  if (template.cover === 'centered') {
    return (
      <header
        className={cn(
          'relative flex flex-col items-center text-center',
          isCard ? 'h-full gap-2 px-5 py-5' : 'gap-6 px-6 py-14 sm:py-20',
          className,
        )}
      >
        {hosts}
        <CoupleNames
          invitation={invitation}
          template={template}
          size={size}
          as={heading}
        />
        <Ornament id={template.ornament} width={isCard ? 76 : 130} />
        {!isCard && message}
        {dateLine}
        {venueLine}
        <div
          className={cn(
            'w-full overflow-hidden',
            isCard ? 'mt-1 min-h-0 flex-1' : 'mt-4 aspect-3/2 max-w-2xl sm:mt-8',
          )}
        >
          {photo}
        </div>
      </header>
    )
  }

  // ---- arch: a photograph under an arched top, names below ---------------
  if (template.cover === 'arch') {
    return (
      <header
        className={cn(
          'relative flex flex-col items-center justify-center text-center',
          isCard ? 'h-full gap-2 px-5 py-5' : 'gap-6 px-6 pt-10 pb-16 sm:pt-14',
          className,
        )}
      >
        <div
          className={cn(
            'shrink-0 overflow-hidden',
            isCard ? 'h-[34%] w-[54%]' : 'aspect-3/4 w-full max-w-xs sm:max-w-sm',
          )}
          style={{ borderRadius: '999px 999px 4px 4px' }}
        >
          {photo}
        </div>
        {hosts}
        <CoupleNames
          invitation={invitation}
          template={template}
          size={size}
          as={heading}
        />
        <Ornament id={template.ornament} width={isCard ? 76 : 130} />
        {!isCard && message}
        {dateLine}
        {venueLine}
      </header>
    )
  }

  // ---- split: photograph on one side, the facts on the other -------------
  if (template.cover === 'split') {
    return (
      <header
        className={cn(
          'relative grid',
          isCard ? 'h-full grid-rows-[1.1fr_1fr]' : 'sm:min-h-[70vh] sm:grid-cols-2',
          className,
        )}
      >
        <div className={cn('overflow-hidden', isCard ? '' : 'aspect-4/3 sm:aspect-auto')}>
          {photo}
        </div>
        <div
          className={cn(
            'flex flex-col justify-center bg-iv-surface text-start',
            isCard ? 'gap-1.5 px-5 py-4' : 'gap-6 px-6 py-12 sm:px-12',
          )}
        >
          {hosts}
          <CoupleNames
            invitation={invitation}
            template={template}
            size={size}
            as={heading}
            className="items-start"
          />
          {!isCard && message}
          <div className="flex flex-col gap-1 text-start">
            <time
              dateTime={invitation.date}
              className={cn(
                'font-invite-body text-iv-ink',
                isCard
                  ? 'text-[clamp(0.5rem,2cqw,0.6875rem)]'
                  : 'text-[0.9375rem] tracking-[0.14em] uppercase',
                language === 'ar' && 'tracking-normal normal-case',
              )}
            >
              {isCard
                ? `${parts.day} ${parts.month} ${parts.year}`
                : formatFullDate(invitation.date, language)}
            </time>
            {venueLine}
          </div>
        </div>
      </header>
    )
  }

  // ---- framed: the whole cover inside a girih border ---------------------
  return (
    <header
      className={cn('relative', isCard ? 'h-full p-3' : 'p-4 sm:p-8', className)}
    >
      <div
        className={cn(
          'relative flex flex-col items-center text-center',
          isCard ? 'h-full gap-2 px-4 py-5' : 'gap-6 px-6 py-14 sm:py-20',
        )}
      >
        <GirihFrame />
        <div className="flex flex-col items-center gap-2">
          {hosts}
          <span className="sr-only">{t.invitation.saveTheDate}</span>
        </div>
        <CoupleNames
          invitation={invitation}
          template={template}
          size={size}
          as={heading}
        />
        <Ornament id={template.ornament} width={isCard ? 76 : 130} />
        {!isCard && message}
        {dateLine}
        {venueLine}
        <div
          className={cn(
            'w-full overflow-hidden',
            isCard ? 'mt-1 min-h-0 flex-1' : 'mt-4 aspect-3/2 max-w-2xl sm:mt-8',
          )}
        >
          {photo}
        </div>
      </div>
    </header>
  )
}
