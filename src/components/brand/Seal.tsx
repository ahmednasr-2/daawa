import { cn } from '@/lib/utils'

interface SealProps {
  /** One or two letters. Two are set either side of a hairline. */
  initials: string
  /** px. The engraving stays proportional. */
  size?: number
  className?: string
  /** Set on the invitation, where the seal picks up the template's accent. */
  tone?: 'gold' | 'current'
  title?: string
}

/**
 * The Daawa seal — a blind-stamped monogram from fine stationery, drawn in
 * hairlines rather than wax. A circle reads the same in both scripts, which is
 * what makes it usable as a bilingual mark.
 */
export function Seal({
  initials,
  size = 44,
  className,
  tone = 'gold',
  title,
}: SealProps) {
  const letters = [...initials.trim()].slice(0, 2)
  const stroke = tone === 'gold' ? 'var(--color-gold)' : 'currentColor'

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={cn('shrink-0 overflow-visible', className)}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <circle
        cx="50"
        cy="50"
        r="47"
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
        opacity="0.9"
      />
      <circle
        cx="50"
        cy="50"
        r="41"
        fill="none"
        stroke={stroke}
        strokeWidth="0.8"
        opacity="0.45"
      />
      {/* Four register marks, the way an engraver would set the die. */}
      {[0, 90, 180, 270].map((angle) => (
        <line
          key={angle}
          x1="50"
          y1="3"
          x2="50"
          y2="9"
          stroke={stroke}
          strokeWidth="1.4"
          opacity="0.75"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}

      {letters.length === 2 ? (
        <>
          <text
            x="34"
            y="50"
            textAnchor="middle"
            dominantBaseline="central"
            fill={stroke}
            style={{ font: '400 30px var(--font-invite)' }}
          >
            {letters[0]}
          </text>
          <line
            x1="50"
            y1="30"
            x2="50"
            y2="70"
            stroke={stroke}
            strokeWidth="0.8"
            opacity="0.4"
          />
          <text
            x="66"
            y="50"
            textAnchor="middle"
            dominantBaseline="central"
            fill={stroke}
            style={{ font: '400 30px var(--font-invite)' }}
          >
            {letters[1]}
          </text>
        </>
      ) : (
        <text
          x="50"
          y="51"
          textAnchor="middle"
          dominantBaseline="central"
          fill={stroke}
          style={{ font: '400 44px var(--font-invite)' }}
        >
          {letters[0] ?? ''}
        </text>
      )}
    </svg>
  )
}
