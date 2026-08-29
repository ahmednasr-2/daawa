import type { Invitation } from '@/types/invitation'

const DRAFT_KEY = 'daawa:draft'
const PUBLISHED_KEY = 'daawa:published'

type PublishedMap = Record<string, Invitation>

function read<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    // Corrupt or unavailable storage is treated as empty.
    return null
  }
}

function write(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function loadDraft(): Invitation | null {
  return read<Invitation>(DRAFT_KEY)
}

export function saveDraft(invitation: Invitation): void {
  write(DRAFT_KEY, invitation)
}

export function clearDraft(): void {
  try {
    window.localStorage.removeItem(DRAFT_KEY)
  } catch {
    // Nothing to clear.
  }
}

/**
 * Publishing writes the invitation under its slug so `/invite/:slug` resolves
 * it. There is no backend yet, so the link works on this device only — the
 * builder says so rather than implying otherwise.
 */
export function publishInvitation(invitation: Invitation): void {
  const published = read<PublishedMap>(PUBLISHED_KEY) ?? {}
  published[invitation.slug] = invitation
  write(PUBLISHED_KEY, published)
}

export function loadPublishedInvitation(slug: string): Invitation | undefined {
  const published = read<PublishedMap>(PUBLISHED_KEY)
  return published?.[slug]
}
