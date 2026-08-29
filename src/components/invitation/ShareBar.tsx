import { Check, Link2, Share2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import { useI18n } from '@/i18n/useI18n'
import { joinNames } from '@/lib/format'
import {
  absoluteInviteUrl,
  copyToClipboard,
  nativeShare,
  prettyInviteUrl,
} from '@/lib/share'
import { cn } from '@/lib/utils'
import type { Invitation } from '@/types/invitation'

interface ShareBarProps {
  invitation: Invitation
  className?: string
}

/**
 * Fixed to the foot of the invitation, because sharing it onward is the one
 * thing a guest does that the couple most wants them to do.
 */
export function ShareBar({ invitation, className }: ShareBarProps) {
  const { t, localize, language } = useI18n()
  const [copied, setCopied] = useState(false)

  const couple = joinNames(
    localize(invitation.couple.partnerA),
    localize(invitation.couple.partnerB),
    language,
  )
  const url = absoluteInviteUrl(invitation.slug)

  async function handleShare() {
    const shared = await nativeShare({
      title: couple,
      text: localize(invitation.message),
      url,
    })
    if (shared) return

    const ok = await copyToClipboard(url)
    if (ok) {
      setCopied(true)
      toast.success(t.invitation.linkCopied)
      window.setTimeout(() => setCopied(false), 2200)
    } else {
      toast.error(t.invitation.linkCopyFailed)
    }
  }

  return (
    <div
      className={cn(
        'sticky bottom-0 z-30 border-t border-iv-rule bg-iv-paper/95 backdrop-blur-md',
        'pb-[env(safe-area-inset-bottom)]',
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-4 px-6 py-3">
        <p className="min-w-0 flex-1 truncate font-body text-xs text-iv-ink-muted">
          <Link2 className="me-1.5 inline size-3.5 align-[-2px]" aria-hidden="true" />
          {prettyInviteUrl(invitation.slug)}
        </p>
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex h-11 shrink-0 items-center gap-2 border border-iv-accent/60 px-5 text-[0.875rem] font-medium text-iv-ink transition-colors hover:bg-iv-accent/10"
        >
          {copied ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <Share2 className="size-4" aria-hidden="true" />
          )}
          {copied ? t.invitation.linkCopied : t.invitation.share}
        </button>
      </div>
    </div>
  )
}
