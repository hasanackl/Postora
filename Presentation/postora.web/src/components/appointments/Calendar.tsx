import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { toDateInput } from '../../utils/appointmentRules'

type CalendarProps = {
  initialDate: string
  minDate?: string
  maxDate?: string
  rangeStart?: string
  rangeEnd?: string
  selectedDays: string[]
  onSelect: (day: string) => void
}

function Calendar({ initialDate, minDate, maxDate, rangeStart, rangeEnd, selectedDays, onSelect }: CalendarProps) {
  const { t, i18n } = useTranslation()
  const locale = i18n.language === 'tr' ? 'tr-TR' : 'en-US'
  const [year, setYear] = useState(Number(initialDate.slice(0, 4)))
  const [month, setMonth] = useState(Number(initialDate.slice(5, 7)) - 1)

  const firstDay = new Date(year, month, 1)
  const dayCount = new Date(year, month + 1, 0).getDate()
  const emptyCount = (firstDay.getDay() + 6) % 7
  const days = Array.from({ length: dayCount }, (_, index) => toDateInput(new Date(year, month, index + 1)))
  const weekDays = Array.from({ length: 7 }, (_, index) =>
    new Date(2024, 0, index + 1).toLocaleDateString(locale, { weekday: 'short' }),
  )
  const canGoBack = !minDate || days[0] > minDate
  const canGoForward = !maxDate || days[dayCount - 1] < maxDate

  function changeMonth(step: number) {
    const date = new Date(year, month + step, 1)
    setYear(date.getFullYear())
    setMonth(date.getMonth())
  }

  function getDayClass(day: string) {
    if (selectedDays.includes(day)) {
      return 'bg-primary text-white font-semibold'
    }
    if (rangeStart && rangeEnd && day >= rangeStart && day <= rangeEnd) {
      return 'bg-mint text-primary-dark'
    }
    return 'hover:bg-page'
  }

  return (
    <div className="p-3 rounded-2xl border border-line">
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => changeMonth(-1)}
          disabled={!canGoBack}
          aria-label={t('calendar.previous')}
          className="w-9 h-9 rounded-full grid place-items-center hover:bg-page disabled:opacity-30"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <p className="font-semibold capitalize">
          {firstDay.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}
        </p>
        <button
          type="button"
          onClick={() => changeMonth(1)}
          disabled={!canGoForward}
          aria-label={t('calendar.next')}
          className="w-9 h-9 rounded-full grid place-items-center hover:bg-page disabled:opacity-30"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {weekDays.map((name) => (
          <span key={name} className="py-1 text-xs text-muted capitalize">
            {name}
          </span>
        ))}

        {Array.from({ length: emptyCount }, (_, index) => (
          <span key={`empty-${index}`} />
        ))}

        {days.map((day) => {
          const isDisabled = (minDate !== undefined && day < minDate) || (maxDate !== undefined && day > maxDate)

          return (
            <button
              key={day}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelect(day)}
              aria-pressed={selectedDays.includes(day)}
              aria-label={new Date(`${day}T00:00`).toLocaleDateString(locale, { dateStyle: 'full' })}
              className={`h-9 rounded-lg text-sm disabled:text-line disabled:hover:bg-transparent ${getDayClass(day)}`}
            >
              {Number(day.slice(8))}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default Calendar