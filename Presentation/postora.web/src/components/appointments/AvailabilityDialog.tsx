import { useEffect, useId, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { Availability } from '../../types/appointment'
import { formatHour, isValidAvailability } from '../../utils/appointmentRules'
import TextInput from '../common/TextInput'
import SelectInput from '../common/SelectInput'
import Button from '../common/Button'

const HOURS = Array.from({ length: 15 }, (_, index) => index + 8)

type AvailabilityDialogProps = {
  today: string
  initial?: Availability
  onSubmit: (availability: Availability) => void
  onClose: () => void
}

function AvailabilityDialog({ today, initial, onSubmit, onClose }: AvailabilityDialogProps) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [form, setForm] = useState<Availability>(
    initial ?? { startDate: today, endDate: today, startHour: 10, endHour: 18 },
  )
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  function update(changes: Partial<Availability>) {
    setForm({ ...form, ...changes })
    setHasError(false)
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    if (isValidAvailability(form, today)) {
      onSubmit(form)
    } else {
      setHasError(true)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="m-auto w-[min(460px,calc(100%-32px))] rounded-2xl bg-white p-6 text-ink backdrop:bg-ink/50"
    >
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <h2 id={titleId} className="font-heading text-xl font-bold">
            {t('appointments.setAvailability')}
          </h2>
          <p className="mt-1 text-sm text-muted">{t('appointments.availabilityHint')}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <TextInput
            label={t('appointments.startDate')}
            type="date"
            min={today}
            value={form.startDate}
            onChange={(e) => update({ startDate: e.target.value })}
          />
          <TextInput
            label={t('appointments.endDate')}
            type="date"
            min={form.startDate}
            value={form.endDate}
            onChange={(e) => update({ endDate: e.target.value })}
          />
          <SelectInput
            label={t('appointments.startHour')}
            value={form.startHour}
            onChange={(e) => update({ startHour: Number(e.target.value) })}
          >
            {HOURS.map((hour) => (
              <option key={hour} value={hour}>
                {formatHour(hour)}
              </option>
            ))}
          </SelectInput>
          <SelectInput
            label={t('appointments.endHour')}
            value={form.endHour}
            onChange={(e) => update({ endHour: Number(e.target.value) })}
          >
            {HOURS.map((hour) => (
              <option key={hour} value={hour}>
                {formatHour(hour)}
              </option>
            ))}
          </SelectInput>
        </div>

        {hasError && (
          <p role="alert" className="text-sm text-accent">
            {t('validation.availability')}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit">{t('appointments.save')}</Button>
        </div>
      </form>
    </dialog>
  )
}

export default AvailabilityDialog