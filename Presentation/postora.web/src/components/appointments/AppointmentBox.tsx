import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendarDays } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { useNow } from '../../hooks/useNow'
import type { ConversationView } from '../../types/conversation'
import type { AttendanceResult, Availability } from '../../types/appointment'
import {
  canCancelAppointment,
  canReportAttendance,
  formatHour,
  getAttendanceStats,
  getBanEnd,
  isUpcoming,
  toDateInput,
} from '../../utils/appointmentRules'
import { formatDate, formatDateTime } from '../../utils/date'
import Button from '../common/Button'
import ConfirmDialog from '../common/ConfirmDialog'
import AvailabilityDialog from './AvailabilityDialog'
import BookingDialog from './BookingDialog'

type AppointmentBoxProps = {
  conversation: ConversationView
  userId: number
}

function AppointmentBox({ conversation, userId }: AppointmentBoxProps) {
  const { t, i18n } = useTranslation()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const now = useNow()
  const [dialog, setDialog] = useState<'availability' | 'booking' | 'cancel' | null>(null)
  const { id, listing, availability, buyerId, sellerId, buyerName, sellerName } = conversation
  const category = data.categories.find((item) => item.id === listing?.categoryId)

  if (!listing || id === 0 || category?.allowsOrder !== false) {
    return null
  }

  const today = toDateInput(now)
  const isSeller = userId === sellerId
  const otherName = isSeller ? buyerName : sellerName
  const appointments = data.appointments.filter((item) => item.conversationId === id)
  const upcoming = appointments.find((item) => isUpcoming(item, now))
  const toReport = appointments.find((item) => canReportAttendance(item, userId, now))
  const stats = getAttendanceStats(data.appointments, isSeller ? buyerId : sellerId)
  const myBanEnd = getBanEnd(data.appointments, userId, now)
  const sellerBanEnd = isSeller ? null : getBanEnd(data.appointments, sellerId, now)
  const isOpen = listing.status === 'approved'
  const canBook = isOpen && !isSeller && availability && availability.endDate >= today && !upcoming
  const takenDates = data.appointments
    .filter((item) => item.listingId === listing.id && item.status === 'scheduled')
    .map((item) => item.date)

  function saveAvailability(newAvailability: Availability) {
    dispatch({
      type: 'appointment/availabilitySet',
      conversationId: id,
      userId,
      availability: newAvailability,
      date: new Date().toISOString(),
    })
    toast.success('toast.availabilitySet')
    setDialog(null)
  }

  function book(appointmentDate: string) {
    dispatch({ type: 'appointment/booked', conversationId: id, userId, appointmentDate, date: new Date().toISOString() })
    toast.success('toast.appointmentBooked')
    setDialog(null)
  }

  function cancel() {
    if (upcoming) {
      dispatch({ type: 'appointment/cancelled', appointmentId: upcoming.id, userId, date: new Date().toISOString() })
      toast.success('toast.appointmentCancelled')
    }
    setDialog(null)
  }

  function report(appointmentId: number, result: AttendanceResult) {
    dispatch({ type: 'appointment/reported', appointmentId, userId, result, date: new Date().toISOString() })
    toast.success('toast.attendanceReported')
  }

  return (
    <section className="p-4 flex flex-col gap-3 rounded-2xl bg-white border border-line">
      <div>
        <h2 className="font-heading text-lg font-bold">
          <FontAwesomeIcon icon={faCalendarDays} className="mr-2 text-primary" />
          {t('appointments.title')}
        </h2>
        <p className="text-sm text-muted">
          {stats.total > 0
            ? t('appointments.reliability', { name: otherName, ...stats })
            : t('appointments.noHistory', { name: otherName })}
        </p>
      </div>

      {myBanEnd && (
        <p className="text-sm text-accent">
          {t('appointments.banned', { date: formatDateTime(myBanEnd, i18n.language) })}
        </p>
      )}
      {sellerBanEnd && <p className="text-sm text-accent">{t('appointments.sellerBanned')}</p>}

      {toReport && (
        <div className="p-3 flex flex-col gap-2 rounded-xl bg-sand">
          <p className="text-sm font-medium">
            {t('appointments.reportQuestion', { date: formatDateTime(toReport.date, i18n.language) })}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => report(toReport.id, 'attended')}>
              {t('appointments.attended')}
            </Button>
            <Button size="sm" variant="secondary" onClick={() => report(toReport.id, 'late')}>
              {t('appointments.late', { name: otherName })}
            </Button>
            <Button size="sm" variant="secondary" onClick={() => report(toReport.id, 'noShow')}>
              {t('appointments.noShow', { name: otherName })}
            </Button>
          </div>
        </div>
      )}

      {upcoming && (
        <div className="p-3 flex flex-col gap-2 rounded-xl bg-mint text-primary-dark">
          <p className="font-medium">
            {t('appointments.scheduled', { date: formatDateTime(upcoming.date, i18n.language) })}
          </p>
          {canCancelAppointment(upcoming, now) ? (
            <Button size="sm" variant="secondary" className="self-start" onClick={() => setDialog('cancel')}>
              {t('appointments.cancel')}
            </Button>
          ) : (
            <p className="text-sm">{t('appointments.cannotCancel')}</p>
          )}
        </div>
      )}

      {!upcoming && availability && (
        <p className="text-sm">
          {t('appointments.availability', {
            start: formatDate(`${availability.startDate}T00:00`, i18n.language),
            end: formatDate(`${availability.endDate}T00:00`, i18n.language),
            startHour: formatHour(availability.startHour),
            endHour: formatHour(availability.endHour),
          })}
        </p>
      )}

      {!upcoming && !availability && (
        <p className="text-sm text-muted">
          {isSeller ? t('appointments.noAvailabilitySeller') : t('appointments.noAvailabilityBuyer')}
        </p>
      )}

      {isOpen && isSeller && !myBanEnd && (
        <Button size="sm" variant="secondary" className="self-start" onClick={() => setDialog('availability')}>
          {availability ? t('appointments.changeAvailability') : t('appointments.setAvailability')}
        </Button>
      )}

      {canBook && !myBanEnd && !sellerBanEnd && (
        <Button size="sm" className="self-start" onClick={() => setDialog('booking')}>
          {t('appointments.book')}
        </Button>
      )}

      {dialog === 'availability' && (
        <AvailabilityDialog
          today={today}
          initial={availability && availability.startDate >= today ? availability : undefined}
          onSubmit={saveAvailability}
          onClose={() => setDialog(null)}
        />
      )}

      {dialog === 'booking' && availability && (
        <BookingDialog
          availability={availability}
          takenDates={takenDates}
          now={now}
          today={today}
          onSubmit={book}
          onClose={() => setDialog(null)}
        />
      )}

      <ConfirmDialog
        open={dialog === 'cancel'}
        title={t('appointments.cancelTitle')}
        message={t('appointments.cancelMessage')}
        confirmLabel={t('appointments.cancel')}
        tone="danger"
        onConfirm={cancel}
        onCancel={() => setDialog(null)}
      />
    </section>
  )
}

export default AppointmentBox