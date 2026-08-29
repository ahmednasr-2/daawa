import { useEffect, useRef, useState, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

/** The logical width the invitation is laid out at before scaling. */
const DEVICE_WIDTH = 390

interface PhonePreviewProps {
  children: ReactNode
  className?: string
  /** Screen height in device pixels. */
  deviceHeight?: number
  label: string
}

/**
 * A phone the invitation actually runs inside, rather than a picture of one.
 * The content is laid out at 390px — a real phone width — then scaled to fit,
 * so what you see is exactly what a guest gets, at whatever size we have room
 * for. Positioning is physical on purpose: the box is pinned to the shell and
 * scaled from its own corner, which is direction-independent.
 */
export function PhonePreview({
  children,
  className,
  deviceHeight = 780,
  label,
}: PhonePreviewProps) {
  const shellRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const shell = shellRef.current
    if (!shell) return

    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / DEVICE_WIDTH)
    })
    observer.observe(shell)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={cn(
        'relative mx-auto w-full max-w-[330px] rounded-[2.25rem] border border-sand-deep bg-ink p-2.5',
        'shadow-[0_30px_70px_-40px_rgba(28,26,23,0.6)]',
        className,
      )}
    >
      <div
        ref={shellRef}
        className="relative overflow-hidden rounded-[1.75rem] bg-paper"
        style={{ height: deviceHeight * scale }}
      >
        {/* The speaker pill, drawn rather than imaged. */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-2 z-20 h-1.5 w-16 -translate-x-1/2 rounded-full bg-ink/15"
        />
        <div
          role="group"
          aria-label={label}
          className="no-scrollbar absolute left-0 top-0 overflow-y-auto overscroll-contain"
          style={{
            width: DEVICE_WIDTH,
            height: deviceHeight,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
