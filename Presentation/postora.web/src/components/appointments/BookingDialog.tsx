import { useEffect, useId, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { Availability } from '../../types/appointment'
import { formatHour, getFreeHours, toAppointmentDate } from '../../utils/appointmentRules'
import Calendar from './Calendar'
import SelectInput from '../common/SelectInput'
import Button from '../common/Button'

type BookingDialogProps = {
  availability: Availability
  takenDates: string[]
  now: Date
  today: string
  onSubmit: (appointmentDate: string) => void
  onClose: () => void
}

function BookingDialog({ availability, takenDates, now, today, onSubmit, onClose }: BookingDialogProps) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const firstDay = availability.startDate > today ? availability.startDate : today
  const [day, setDay] = useState(firstDay)
  const [hour, setHour] = useState('')
  const freeHours = getFreeHours(availability, day, takenDates, now)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (hour === '') return

    onSubmit(toAppointmentDate(day, Number(hour)))
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="m-auto w-[min(420px,calc(100%-32px))] rounded-2xl bg-white p-6 text-ink backdrop:bg-ink/50"
    >
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h2 id={titleId} className="font-heading text-xl font-bold">
          {t('appointments.book')}
        </h2>

        <p className="text-sm text-muted">{t('appointments.bookHint')}</p>

        <Calendar
          initialDate={firstDay}
          minDate={firstDay}
          maxDate={availability.endDate}
          rangeStart={firstDay}
          rangeEnd={availability.endDate}
          selectedDays={[day]}
          onSelect={(newDay) => {
            setDay(newDay)
            setHour('')
          }}
        />

        {freeHours.length > 0 ? (
          <SelectInput
            label={t('appointments.hour')}
            placeholder={t('appointments.pickHour')}
            value={hour}
            onChange={(e) => setHour(e.target.value)}
          >
            {freeHours.map((item) => (
              <option key={item} value={item}>
                {formatHour(item)}
              </option>
            ))}
          </SelectInput>
        ) : (
          <p className="text-sm text-accent">{t('appointments.noFreeHours')}</p>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" disabled={hour === ''}>
            {t('appointments.book')}
          </Button>
        </div>
      </form>
    </dialog>
  )
}

export default BookingDialog