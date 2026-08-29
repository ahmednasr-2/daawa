import { useId, useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'

import { useI18n } from '@/i18n/useI18n'
import { formatDate, formatNumber, interpolate, joinNames } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Invitation, MealPreference, RsvpReply } from '@/types/invitation'

interface RsvpFormProps {
  invitation: Invitation
  /** The builder preview shows the form but must not accept replies. */
  readOnly?: boolean
}

const MEALS: MealPreference[] = ['any', 'vegetarian', 'fish', 'chicken']

export function RsvpForm({ invitation, readOnly = false }: RsvpFormProps) {
  const { t, localize, language } = useI18n()
  const fieldId = useId()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [attending, setAttending] = useState<boolean | null>(null)
  const [guests, setGuests] = useState(1)
  const [meal, setMeal] = useState<MealPreference>('any')
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [reply, setReply] = useState<RsvpReply | null>(null)

  const coupleNames = joinNames(
    localize(invitation.couple.partnerA),
    localize(invitation.couple.partnerB),
    language,
  )

  const deadlinePassed = new Date(invitation.rsvp.deadline) < new Date()

  const mealLabel: Record<MealPreference, string> = {
    any: t.rsvp.mealAny,
    vegetarian: t.rsvp.mealVegetarian,
    fish: t.rsvp.mealFish,
    chicken: t.rsvp.mealChicken,
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (readOnly) return

    if (!name.trim()) {
      setError(t.rsvp.errorName)
      return
    }
    if (attending === null) {
      setError(t.rsvp.errorAttending)
      return
    }

    setError(null)
    setReply({
      name: name.trim(),
      phone: phone.trim() || undefined,
      attending,
      guests: attending ? guests : 0,
      meal: invitation.rsvp.askMealPreference && attending ? meal : undefined,
      note: note.trim() || undefined,
    })
  }

  if (deadlinePassed && !reply) {
    return (
      <div className="border border-iv-rule bg-iv-paper p-8 text-center">
        <p className="font-invite text-xl text-iv-ink">{t.rsvp.closed}</p>
        <p className="mt-2 text-sm leading-relaxed text-iv-ink-muted">
          {t.rsvp.closedBody}
        </p>
        {invitation.rsvp.contactPhone && (
          <a
            href={`tel:${invitation.rsvp.contactPhone.replace(/\s/g, '')}`}
            className="mt-4 inline-block text-sm text-iv-accent underline underline-offset-4"
          >
            {invitation.rsvp.contactPhone}
          </a>
        )}
      </div>
    )
  }

  if (reply) {
    return (
      <div className="flex flex-col items-center gap-4 border border-iv-accent/40 bg-iv-surface p-8 text-center sm:p-10">
        <span className="inline-flex size-11 items-center justify-center rounded-full border border-iv-accent/60 text-iv-accent">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h3 className="font-invite text-2xl leading-tight text-iv-ink">
          {reply.attending ? t.rsvp.thanksYesTitle : t.rsvp.thanksNoTitle}
        </h3>
        <p className="max-w-sm text-[0.9375rem] leading-relaxed text-iv-ink-muted">
          {interpolate(
            reply.attending ? t.rsvp.thanksYesBody : t.rsvp.thanksNoBody,
            {
              couple: coupleNames,
              date: formatDate(invitation.date, language),
            },
          )}
        </p>
        <button
          type="button"
          onClick={() => setReply(null)}
          className="text-sm text-iv-accent underline underline-offset-4"
        >
          {t.rsvp.changeReply}
        </button>
      </div>
    )
  }

  const labelClass = 'eyebrow text-iv-ink-muted'
  const inputClass = cn(
    'h-12 w-full border border-iv-rule bg-iv-paper px-4 text-[0.9375rem] text-iv-ink',
    'outline-none transition-colors placeholder:text-iv-ink-muted/60',
    'hover:border-iv-ink-muted focus-visible:border-iv-accent focus-visible:outline-1 focus-visible:outline-iv-accent',
  )

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-start" noValidate>
      <p className="text-center text-[0.9375rem] leading-relaxed text-iv-ink-muted">
        {interpolate(t.rsvp.body, {
          date: formatDate(invitation.rsvp.deadline, language),
        })}
      </p>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${fieldId}-name`} className={labelClass}>
          {t.rsvp.name}
        </label>
        <input
          id={`${fieldId}-name`}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t.rsvp.namePlaceholder}
          autoComplete="name"
          className={inputClass}
        />
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className={cn(labelClass, 'mb-2')}>{t.rsvp.attending}</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            { value: true, label: t.rsvp.yes },
            { value: false, label: t.rsvp.no },
          ].map((option) => (
            <label
              key={String(option.value)}
              className={cn(
                'flex h-12 cursor-pointer items-center gap-3 border px-4 text-[0.9375rem] transition-colors',
                attending === option.value
                  ? 'border-iv-accent bg-iv-accent/10 text-iv-ink'
                  : 'border-iv-rule text-iv-ink-muted hover:border-iv-ink-muted',
              )}
            >
              <input
                type="radio"
                name={`${fieldId}-attending`}
                checked={attending === option.value}
                onChange={() => setAttending(option.value)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'size-2 rotate-45 border',
                  attending === option.value
                    ? 'border-iv-accent bg-iv-accent'
                    : 'border-iv-ink-muted',
                )}
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      {attending === true && invitation.rsvp.allowPlusOnes && (
        <div className="flex flex-col gap-2">
          <label htmlFor={`${fieldId}-guests`} className={labelClass}>
            {t.rsvp.guests}
          </label>
          <select
            id={`${fieldId}-guests`}
            value={guests}
            onChange={(event) => setGuests(Number(event.target.value))}
            className={inputClass}
          >
            {Array.from({ length: invitation.rsvp.maxGuests }, (_, i) => i + 1).map(
              (count) => (
                <option key={count} value={count}>
                  {formatNumber(count, language)}
                </option>
              ),
            )}
          </select>
          <p className="text-xs text-iv-ink-muted">{t.rsvp.guestsHint}</p>
        </div>
      )}

      {attending === true && invitation.rsvp.askMealPreference && (
        <div className="flex flex-col gap-2">
          <label htmlFor={`${fieldId}-meal`} className={labelClass}>
            {t.rsvp.meal}
          </label>
          <select
            id={`${fieldId}-meal`}
            value={meal}
            onChange={(event) => setMeal(event.target.value as MealPreference)}
            className={inputClass}
          >
            {MEALS.map((option) => (
              <option key={option} value={option}>
                {mealLabel[option]}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor={`${fieldId}-phone`} className={labelClass}>
          {t.rsvp.phone}
        </label>
        <input
          id={`${fieldId}-phone`}
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder={t.rsvp.phonePlaceholder}
          autoComplete="tel"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${fieldId}-note`} className={labelClass}>
          {t.rsvp.note}
        </label>
        <textarea
          id={`${fieldId}-note`}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder={t.rsvp.notePlaceholder}
          rows={3}
          className={cn(inputClass, 'h-auto resize-y py-3 leading-relaxed')}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-iv-accent">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={readOnly}
        className="h-13 w-full bg-iv-ink px-6 text-[0.9375rem] font-medium text-iv-paper transition-opacity hover:opacity-90 disabled:opacity-45"
      >
        {t.rsvp.submit}
      </button>
    </form>
  )
}
