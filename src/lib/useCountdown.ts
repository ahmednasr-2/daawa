import { useEffect, useMemo, useState } from 'react'

export interface Countdown {
  days: number
  hours: number
  minutes: number
  seconds: number
  /** The date has passed. */
  isPast: boolean
  /** The wedding is today — the countdown gives way to a greeting. */
  isToday: boolean
}

function measure(target: number, now: number): Countdown {
  const diff = target - now
  const isPast = diff <= 0
  const total = Math.max(0, diff)

  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1000) % 60),
    isPast,
    isToday: new Date(target).toDateString() === new Date(now).toDateString(),
  }
}

/** Ticks once a second, and stops if the date is not a date. */
export function useCountdown(iso: string): Countdown {
  const target = useMemo(() => {
    const time = new Date(iso).getTime()
    return Number.isNaN(time) ? null : time
  }, [iso])

  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (target === null) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [target])

  return useMemo(
    () =>
      target === null
        ? { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false, isToday: false }
        : measure(target, now),
    [target, now],
  )
}
