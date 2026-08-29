import { useState } from 'react'
import { ImagePlus, X } from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { PHOTO_LIST } from '@/data/images'
import { useI18n } from '@/i18n/useI18n'
import { imageUrl } from '@/lib/image'
import { cn } from '@/lib/utils'
import type { ImageRef } from '@/types/invitation'

interface PhotoLibraryDialogProps {
  onSelect: (photo: ImageRef) => void
  trigger: React.ReactNode
}

export function PhotoLibraryDialog({ onSelect, trigger }: PhotoLibraryDialogProps) {
  const { t, localize } = useI18n()
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t.builder.photos.libraryTitle}</DialogTitle>
          <DialogDescription>{t.builder.photos.libraryBody}</DialogDescription>
        </DialogHeader>

        <div className="-mx-2 grid max-h-[55vh] grid-cols-3 gap-2 overflow-y-auto px-2 sm:grid-cols-4">
          {PHOTO_LIST.map((photo) => (
            <button
              key={photo.url}
              type="button"
              onClick={() => {
                onSelect(photo)
                setOpen(false)
              }}
              className="group aspect-square overflow-hidden rounded-xs border border-sand transition-colors hover:border-ink"
            >
              <img
                src={imageUrl(photo.url, 240)}
                alt={localize(photo.alt)}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

interface PhotoSlotProps {
  photo?: ImageRef
  /** Only needed for an empty slot — a filled one is replaced by removing it. */
  onSelect?: (photo: ImageRef) => void
  onRemove?: () => void
  className?: string
  removeLabel: string
}

/** One photograph, with the library behind it and a way to take it back out. */
export function PhotoSlot({
  photo,
  onSelect,
  onRemove,
  className,
  removeLabel,
}: PhotoSlotProps) {
  const { t, localize } = useI18n()

  if (!photo) {
    return (
      <PhotoLibraryDialog
        onSelect={onSelect ?? (() => undefined)}
        trigger={
          <button
            type="button"
            className={cn(
              'flex aspect-square flex-col items-center justify-center gap-2 rounded-xs border border-dashed border-sand-deep text-ink-muted transition-colors hover:border-ink hover:text-ink',
              className,
            )}
          >
            <ImagePlus className="size-5" aria-hidden="true" />
            <span className="text-[0.75rem]">{t.builder.photos.addPhoto}</span>
          </button>
        }
      />
    )
  }

  return (
    <div className={cn('group relative aspect-square overflow-hidden rounded-xs border border-sand', className)}>
      <img
        src={imageUrl(photo.url, 320)}
        alt={localize(photo.alt)}
        loading="lazy"
        className="h-full w-full object-cover"
      />
      {onRemove && (
        <Button
          variant="secondary"
          size="icon-sm"
          onClick={onRemove}
          className="absolute inset-e-1.5 top-1.5 bg-paper/90 hover:bg-paper"
        >
          <X className="size-3.5" />
          <span className="sr-only">{removeLabel}</span>
        </Button>
      )}
    </div>
  )
}
