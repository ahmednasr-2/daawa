import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'

import { createDraft, draftReducer } from './draft'
import { PHOTO_LIBRARY } from '@/data/images'
import { toSlug } from '@/lib/format'
import { clearDraft, loadDraft, publishInvitation, saveDraft } from '@/lib/storage'
import type { Language } from '@/i18n/types'
import type { Invitation } from '@/types/invitation'

const EMPTY_DRAFT = () => createDraft(PHOTO_LIBRARY.goldenBouquet)

/**
 * Holds the draft, keeps it on the device, and knows when it is complete
 * enough to publish. The editor components stay presentational.
 */
export function useInvitationDraft(language: Language) {
  const [draft, dispatch] = useReducer(
    draftReducer,
    undefined,
    () => loadDraft() ?? EMPTY_DRAFT(),
  )
  const [publishedSlug, setPublishedSlug] = useState<string | null>(null)

  useEffect(() => {
    saveDraft(draft)
  }, [draft])

  const names = useMemo(
    () => ({
      a: draft.couple.partnerA[language] || draft.couple.partnerA.en,
      b: draft.couple.partnerB[language] || draft.couple.partnerB.en,
    }),
    [draft.couple, language],
  )

  /** The address the couple will read aloud, kept in sync with the names. */
  const slug = useMemo(
    () => toSlug(names.a, names.b) || 'your-invitation',
    [names],
  )

  const hasNames = Boolean(names.a.trim() && names.b.trim())
  const hasDate = Boolean(draft.date)
  const canPublish = hasNames && hasDate

  const publish = useCallback(() => {
    if (!canPublish) return null
    const invitation: Invitation = { ...draft, slug }
    publishInvitation(invitation)
    dispatch({ type: 'load', invitation })
    setPublishedSlug(slug)
    return slug
  }, [canPublish, draft, slug])

  const reset = useCallback(() => {
    clearDraft()
    dispatch({ type: 'reset', invitation: EMPTY_DRAFT() })
    setPublishedSlug(null)
  }, [])

  /** What the preview renders: the draft, wearing the slug it would publish to. */
  const preview = useMemo<Invitation>(() => ({ ...draft, slug }), [draft, slug])

  return {
    draft,
    preview,
    dispatch,
    slug,
    hasNames,
    hasDate,
    canPublish,
    publish,
    reset,
    publishedSlug,
    dismissPublished: () => setPublishedSlug(null),
  }
}
