import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon } from 'lucide-react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'

/**
 * Light-only: Daawa's surface is paper, so there is no theme to read.
 */
function Toaster(props: ToasterProps) {
  return (
    <Sonner
      className="toaster group font-body"
      position="bottom-center"
      icons={{
        success: <CircleCheckIcon className="size-4 text-gold-ink" />,
        info: <InfoIcon className="size-4" />,
        error: <OctagonXIcon className="size-4 text-henna" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      toastOptions={{
        classNames: {
          toast:
            'border border-sand-deep bg-paper text-ink shadow-[0_8px_28px_-12px_rgba(28,26,23,0.28)]',
          description: 'text-ink-muted',
        },
      }}
      style={
        {
          '--normal-bg': 'var(--dw-paper)',
          '--normal-text': 'var(--dw-ink)',
          '--normal-border': 'var(--dw-sand-deep)',
          '--border-radius': '2px',
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
