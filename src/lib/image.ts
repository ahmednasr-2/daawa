const UNSPLASH_HOST = 'images.unsplash.com'

/**
 * Invitations are opened on phones over mobile data, so every image is
 * requested at the size it is displayed. Unsplash resizes on their CDN; any
 * other URL is passed through untouched, which is what the builder needs when
 * a couple pastes their own link.
 */
export function imageUrl(url: string, width: number): string {
  if (!url.includes(UNSPLASH_HOST)) return url
  const [base] = url.split('?')
  return `${base}?auto=format&fit=crop&w=${width}&q=72`
}

/** Two densities is enough; a third rarely earns its bytes. */
export function imageSrcSet(url: string, width: number): string | undefined {
  if (!url.includes(UNSPLASH_HOST)) return undefined
  return `${imageUrl(url, width)} 1x, ${imageUrl(url, width * 2)} 2x`
}

export function unsplash(id: string): string {
  return `https://${UNSPLASH_HOST}/photo-${id}`
}
