import { useState } from 'react'
import { ArrowRight, Copy, Check, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { toast } from 'sonner'

import { Seal } from '@/components/brand/Seal'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useI18n } from '@/i18n/useI18n'
import { joinNames } from '@/lib/format'
import {
  absoluteInviteUrl,
  copyToClipboard,
  invitePath,
  prettyInviteUrl,
  whatsappShareUrl,
} from '@/lib/share'
import type { Invitation } from '@/types/invitation'

interface PublishDialogProps {
  invitation: Invitation
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PublishDialog({
  invitation,
  open,
  onOpenChange,
}: PublishDialogProps) {
  const { t, localize, language } = useI18n()
  const [copied, setCopied] = useState(false)

  const couple = joinNames(
    localize(invitation.couple.partnerA),
    localize(invitation.couple.partnerB),
    language,
  )
  const url = absoluteInviteUrl(invitation.slug)

  async function handleCopy() {
    const ok = await copyToClipboard(url)
    if (ok) {
      setCopied(true)
      toast.success(t.builder.published.copied)
      window.setTimeout(() => setCopied(false), 2200)
    } else {
      toast.error(t.invitation.linkCopyFailed)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader className="items-center text-center">
          <Seal initials={couple.charAt(0)} size={48} className="mb-1" />
          <DialogTitle>{t.builder.published.title}</DialogTitle>
          <DialogDescription>{t.builder.published.body}</DialogDescription>
        </DialogHeader>

        <p
          dir="ltr"
          className="border border-sand-deep bg-linen px-4 py-3 text-center font-body text-[0.9375rem] break-all text-ink"
        >
          {prettyInviteUrl(invitation.slug)}
        </p>

        <div className="flex flex-col gap-2">
          <Button onClick={handleCopy}>
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? t.builder.published.copied : t.builder.published.copy}
          </Button>

          <Button variant="outline" asChild>
            <a
              href={whatsappShareUrl(`${couple} — ${localize(invitation.message)}`, url)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-4" />
              {t.builder.published.whatsapp}
            </a>
          </Button>

          <Button variant="ghost" asChild>
            <Link to={invitePath(invitation.slug)}>
              {t.builder.published.open}
              <ArrowRight className="size-4 rtl:-scale-x-100" />
            </Link>
          </Button>
        </div>

        <p className="text-center text-[0.75rem] leading-relaxed text-ink-muted">
          {t.builder.published.note}
        </p>
      </DialogContent>
    </Dialog>
  )
}
