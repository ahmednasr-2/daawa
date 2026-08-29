import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

import { useI18n } from '@/i18n/useI18n'
import { interpolate } from '@/lib/format'
import { imageSrcSet, imageUrl } from '@/lib/image'
import { cn } from '@/lib/utils'
import type { ImageRef } from '@/types/invitation'

interface GalleryProps {
  photos: readonly ImageRef[]
}

export function Gallery({ photos }: GalleryProps) {
  const { t, localize, language, direction } = useI18n()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) =>
        current === null
          ? null
          : (current + delta + photos.length) % photos.length,
      )
    },
    [photos.length],
  )

  useEffect(() => {
    if (openIndex === null) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(null)
      // Arrow keys follow the reading direction, not the pixel direction.
      const forward = direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
      const back = direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft'
      if (event.key === forward) step(1)
      if (event.key === back) step(-1)
    }

    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [openIndex, direction, step])

  if (photos.length === 0) return null

  const lightbox =
    openIndex === null ? null : { index: openIndex, photo: photos[openIndex] }

  return (
    <>
      {/* The first photograph is given twice the room of the rest. */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {photos.map((photo, index) => (
          <button
            key={`${photo.url}-${index}`}
            type="button"
            onClick={() => setOpenIndex(index)}
            className={cn(
              'group relative overflow-hidden bg-iv-surface',
              index === 0
                ? 'col-span-2 aspect-4/3 sm:row-span-2 sm:aspect-auto'
                : 'aspect-square',
            )}
          >
            <img
              src={imageUrl(photo.url, index === 0 ? 800 : 400)}
              srcSet={imageSrcSet(photo.url, index === 0 ? 800 : 400)}
              alt={localize(photo.alt)}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-iv-ink-muted">
        {t.invitation.galleryHint}
      </p>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.invitation.gallery}
          className="animate-fade fixed inset-0 z-50 flex flex-col bg-ink/94 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-4 py-3">
            <p className="font-body text-xs text-paper/60">
              {interpolate(t.invitation.photoOf, {
                n: new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-GB').format(
                  lightbox.index + 1,
                ),
                total: new Intl.NumberFormat(
                  language === 'ar' ? 'ar-EG' : 'en-GB',
                ).format(photos.length),
              })}
            </p>
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              autoFocus
              className="inline-flex size-11 items-center justify-center rounded-xs text-paper/80 hover:text-paper"
            >
              <X className="size-5" />
              <span className="sr-only">{t.invitation.closePhoto}</span>
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center px-4 pb-4">
            <img
              src={imageUrl(lightbox.photo.url, 1400)}
              alt={localize(lightbox.photo.alt)}
              className="max-h-full w-auto max-w-full object-contain"
            />
          </div>

          {photos.length > 1 && (
            <div className="flex items-center justify-center gap-3 pb-8">
              <button
                type="button"
                onClick={() => step(-1)}
                className="inline-flex size-12 items-center justify-center rounded-full border border-paper/25 text-paper/80 transition-colors hover:border-paper/60 hover:text-paper"
              >
                <ChevronLeft className="size-5 rtl:-scale-x-100" />
                <span className="sr-only">{t.invitation.previousPhoto}</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="inline-flex size-12 items-center justify-center rounded-full border border-paper/25 text-paper/80 transition-colors hover:border-paper/60 hover:text-paper"
              >
                <ChevronRight className="size-5 rtl:-scale-x-100" />
                <span className="sr-only">{t.invitation.nextPhoto}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}
