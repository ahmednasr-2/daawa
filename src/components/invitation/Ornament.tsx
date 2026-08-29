import { cn } from '@/lib/utils'
import type { OrnamentId } from '@/types/invitation'

interface OrnamentProps {
  id: OrnamentId
  className?: string
  width?: number
}

/**
 * One motif per template, drawn in hairlines so it reads as engraving rather
 * than clip art. Everything is presentational — never announced.
 */
export function Ornament({ id, className, width = 120 }: OrnamentProps) {
  if (id === 'none') return null

  const shared = {
    'aria-hidden': true as const,
    focusable: 'false' as const,
    className: cn('text-iv-accent', className),
  }

  if (id === 'rule') {
    return (
      <svg {...shared} width={width} height={12} viewBox="0 0 120 12" fill="none">
        <path d="M0 6h48M72 6h48" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
        <path
          d="M60 1.5 64.5 6 60 10.5 55.5 6z"
          stroke="currentColor"
          strokeWidth="0.9"
          fill="none"
        />
      </svg>
    )
  }

  if (id === 'sprig') {
    return (
      <svg {...shared} width={width} height={26} viewBox="0 0 120 26" fill="none">
        <path d="M6 13h34M80 13h34" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
        <g stroke="currentColor" strokeWidth="0.9" fill="none">
          <path d="M60 3v20" opacity="0.7" />
          <path d="M60 8c-5-1-8-3-9-6 4 0 7 2 9 6zM60 8c5-1 8-3 9-6-4 0-7 2-9 6z" />
          <path d="M60 15c-4.5-1-7.5-2.8-8.5-5.6 3.7 0 6.6 1.9 8.5 5.6zM60 15c4.5-1 7.5-2.8 8.5-5.6-3.7 0-6.6 1.9-8.5 5.6z" />
          <circle cx="60" cy="22.5" r="1.6" />
        </g>
      </svg>
    )
  }

  // girih — an eight-point star from two squares, the way it is actually set out
  return (
    <svg {...shared} width={width} height={28} viewBox="0 0 120 28" fill="none">
      <path d="M0 14h42M78 14h42" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <g stroke="currentColor" strokeWidth="0.9" fill="none">
        <rect x="51" y="5" width="18" height="18" />
        <rect
          x="51"
          y="5"
          width="18"
          height="18"
          transform="rotate(45 60 14)"
        />
        <circle cx="60" cy="14" r="3.2" opacity="0.65" />
      </g>
    </svg>
  )
}

// Physical corners on purpose: four diamonds are mirror-symmetric, so there
// is nothing for RTL to flip.
const CORNERS = [
  '-top-1.5 -left-1.5',
  '-top-1.5 -right-1.5',
  '-bottom-1.5 -left-1.5',
  '-bottom-1.5 -right-1.5',
] as const

/**
 * The border the Andalus cover sits inside: a double hairline with a girih
 * diamond pinned at each corner, the way a bordered card is actually set out.
 * Drawn with elements rather than a stretched SVG so the corners stay square
 * at every aspect ratio.
 */
export function GirihFrame({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 border border-iv-accent/60',
        className,
      )}
    >
      <div className="absolute inset-[5px] border border-iv-accent/25" />
      {CORNERS.map((position) => (
        <svg
          key={position}
          viewBox="0 0 14 14"
          className={cn('absolute size-3 text-iv-accent', position)}
          fill="none"
        >
          <path d="M7 1.5 12.5 7 7 12.5 1.5 7z" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      ))}
    </div>
  )
}
