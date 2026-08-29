/** The public face of a Daawa link. Real hosting comes later. */
export const DAAWA_DOMAIN = 'daawa.app'

export function invitePath(slug: string): string {
  return `/invite/${slug}`
}

/** "daawa.app/ahmed-and-sara" — what couples see and read aloud. */
export function prettyInviteUrl(slug: string): string {
  return `${DAAWA_DOMAIN}/${slug}`
}

/** The address that actually resolves in this browser. */
export function absoluteInviteUrl(slug: string): string {
  if (typeof window === 'undefined') return `https://${prettyInviteUrl(slug)}`
  return `${window.location.origin}${invitePath(slug)}`
}

export function whatsappShareUrl(text: string, url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`
}

export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Falls through to the manual path below.
  }
  return false
}

/**
 * Uses the native share sheet where the browser has one — which is where most
 * invitations are actually sent from. Returns false when it is unavailable so
 * the caller can fall back to copying.
 */
export async function nativeShare(data: ShareData): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.share) return false
  try {
    await navigator.share(data)
    return true
  } catch {
    return false
  }
}
