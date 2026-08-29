import { useI18n } from '@/i18n/useI18n'
import { cn } from '@/lib/utils'
import type { Invitation, InvitationTemplate } from '@/types/invitation'

const FACE_CLASS = {
  invite: 'font-invite',
  display: 'font-display',
  body: 'font-body',
} as const

interface CoupleNamesProps {
  invitation: Invitation
  template: InvitationTemplate
  size?: 'card' | 'full'
  className?: string
  /**
   * `h1` on a real invitation page, where the couple are the page. Previews
   * and showcase cards render inside another document that has its own h1.
   */
  as?: 'h1' | 'p'
}

/**
 * The loudest type on any Daawa. The ampersand is set apart from the names so
 * the two people read as two people, and it becomes "و" in Arabic — a joining
 * letter, so it sits tight against the second name rather than floating.
 */
export function CoupleNames({
  invitation,
  template,
  size = 'full',
  className,
  as: Tag = 'h1',
}: CoupleNamesProps) {
  const { localize, language } = useI18n()
  const a = localize(invitation.couple.partnerA)
  const b = localize(invitation.couple.partnerB)
  const isArabic = language === 'ar'

  const nameClass = cn(
    FACE_CLASS[template.nameFace],
    template.nameItalic && 'italic',
    template.nameCaps && !isArabic && 'uppercase',
    template.nameCaps && !isArabic
      ? 'tracking-[0.14em]'
      : 'tracking-[-0.01em]',
    size === 'card'
      ? template.nameCaps && !isArabic
        ? 'text-[clamp(0.9rem,4.2cqw,1.5rem)]'
        : 'text-[clamp(1.25rem,6.5cqw,2.25rem)]'
      : template.nameCaps && !isArabic
        ? 'text-[clamp(1.5rem,1rem+2.2vw,2.75rem)]'
        : 'text-[clamp(2.5rem,1.5rem+5vw,4.75rem)]',
    'leading-[1.05]',
  )

  const joinerClass = cn(
    'font-invite text-iv-accent',
    size === 'card'
      ? 'text-[clamp(0.75rem,3.2cqw,1.15rem)]'
      : 'text-[clamp(1.25rem,0.9rem+1.4vw,2rem)]',
  )

  return (
    <Tag
      className={cn(
        'flex flex-col items-center gap-1 text-balance text-iv-ink',
        className,
      )}
    >
      {/* Laid out as three lines, announced as one. */}
      <span aria-hidden="true" className="contents">
        <span className={nameClass}>{a}</span>
        <span className={joinerClass}>{isArabic ? 'و' : '&'}</span>
        <span className={nameClass}>{b}</span>
      </span>
      <span className="sr-only">{isArabic ? `${a} و${b}` : `${a} and ${b}`}</span>
    </Tag>
  )
}
