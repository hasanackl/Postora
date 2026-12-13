import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendarDays } from '@fortawesome/free-solid-svg-icons'
import type { UpcomingAppointment } from '../../types/appointment'
import { formatDateTime } from '../../utils/date'

type UpcomingAppointmentsProps = {
  appointments: UpcomingAppointment[]
}

function UpcomingAppointments({ appointments }: UpcomingAppointmentsProps) {
  const { t, i18n } = useTranslation()

  return (
    <section className="p-5 rounded-2xl bg-white border border-line shadow-sm">
      <h2 className="mb-4 flex items-center gap-2.5 font-heading text-lg font-bold">
        <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 grid place-items-center text-sm">
          <FontAwesomeIcon icon={faCalendarDays} />
        </span>
        {t('appointments.upcoming')}
      </h2>

      {appointments.length === 0 ? (
        <p className="text-sm text-muted">{t('appointments.noUpcoming')}</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {appointments.map((item) => (
            <li key={item.id}>
              <Link to={item.link} className="p-3 flex flex-wrap items-center gap-3 rounded-xl bg-page hover:bg-mint transition-colors">
                <span className="w-10 h-10 shrink-0 rounded-xl bg-mint text-primary grid place-items-center">
                  <FontAwesomeIcon icon={faCalendarDays} />
                </span>
                <span className="flex-1 min-w-[160px] flex flex-col">
                  <span className="font-medium truncate">{item.listingTitle}</span>
                  <span className="text-sm text-muted truncate">{item.otherPartyName}</span>
                </span>
                <span className="shrink-0 px-3 py-1 rounded-full bg-white text-sm font-semibold text-primary">
                  {formatDateTime(item.date, i18n.language)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default UpcomingAppointments