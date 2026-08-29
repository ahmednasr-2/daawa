import { useEffect } from 'react'
import { useParams } from 'react-router'

import { InvitationView } from '@/components/invitation/InvitationView'
import { findDemoInvitation } from '@/data/invitations'
import { useI18n } from '@/i18n/useI18n'
import { joinNames } from '@/lib/format'
import { loadPublishedInvitation } from '@/lib/storage'
import { NotFoundPage } from './NotFoundPage'

export function InvitePage() {
  const { slug = '' } = useParams()
  const { localize, language, t } = useI18n()

  // Demo invitations first, then anything published from the builder.
  const invitation = findDemoInvitation(slug) ?? loadPublishedInvitation(slug)

  const title = invitation
    ? `${joinNames(
        localize(invitation.couple.partnerA),
        localize(invitation.couple.partnerB),
        language,
      )} · ${t.brand.name}`
    : `${t.invitation.notFoundTitle} · ${t.brand.name}`

  useEffect(() => {
    document.title = title
  }, [title])

  if (!invitation) return <NotFoundPage />

  return (
    <main className="min-h-dvh bg-paper">
      <InvitationView invitation={invitation} />
    </main>
  )
}
