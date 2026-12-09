import type { Appointment, AttendanceStats, Availability } from '../types/appointment'

const HOUR = 60 * 60 * 1000
const DAY = 24 * HOUR
const NO_SHOW_LIMIT = 2
const NO_SHOW_PERIOD = 30 * DAY
const BAN_DURATION = 7 * DAY

export function toDateInput(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function toAppointmentDate(day: string, hour: number) {
  const [year, month, date] = day.split('-').map(Number)
  return new Date(year, month - 1, date, hour).toISOString()
}

export function formatHour(hour: number) {
  return `${String(hour).padStart(2, '0')}:00`
}

export function isValidAvailability(availability: Availability, today: string) {
  const { startDate, endDate, startHour, endHour } = availability
  return startDate >= today && startDate <= endDate && startHour < endHour
}

export function getFreeHours(availability: Availability, day: string, takenDates: string[], now: Date) {
  const hours: number[] = []
  if (day < availability.startDate || day > availability.endDate) return hours

  for (let hour = availability.startHour; hour < availability.endHour; hour++) {
    const date = toAppointmentDate(day, hour)
    if (new Date(date) > now && !takenDates.includes(date)) {
      hours.push(hour)
    }
  }

  return hours
}

export function isUpcoming(appointment: Appointment, now: Date) {
  return appointment.status === 'scheduled' && new Date(appointment.date) > now
}

export function canCancelAppointment(appointment: Appointment, now: Date) {
  return appointment.status === 'scheduled' && new Date(appointment.date).getTime() - now.getTime() > DAY
}

export function isReminderDue(appointment: Appointment, now: Date) {
  const timeLeft = new Date(appointment.date).getTime() - now.getTime()
  return appointment.status === 'scheduled' && !appointment.reminderSent && timeLeft > 0 && timeLeft <= DAY
}

export function canReportAttendance(appointment: Appointment, userId: number, now: Date) {
  const isPast = appointment.status === 'scheduled' && new Date(appointment.date) <= now

  if (userId === appointment.buyerId) return isPast && !appointment.reportByBuyer
  if (userId === appointment.sellerId) return isPast && !appointment.reportBySeller
  return false
}

function getResultsAbout(appointments: Appointment[], userId: number) {
  return appointments.flatMap((appointment) => {
    if (appointment.buyerId === userId && appointment.reportBySeller) {
      return [{ result: appointment.reportBySeller, date: appointment.date }]
    }
    if (appointment.sellerId === userId && appointment.reportByBuyer) {
      return [{ result: appointment.reportByBuyer, date: appointment.date }]
    }
    return []
  })
}

export function getAttendanceStats(appointments: Appointment[], userId: number): AttendanceStats {
  const results = getResultsAbout(appointments, userId)

  return {
    total: results.length,
    noShow: results.filter((item) => item.result === 'noShow').length,
    late: results.filter((item) => item.result === 'late').length,
  }
}

export function getBanEnd(appointments: Appointment[], userId: number, now: Date): string | null {
  const noShowTimes = getResultsAbout(appointments, userId)
    .filter((item) => item.result === 'noShow')
    .map((item) => new Date(item.date).getTime())
    .filter((time) => now.getTime() - time <= NO_SHOW_PERIOD)

  if (noShowTimes.length < NO_SHOW_LIMIT) return null

  const banEnd = Math.max(...noShowTimes) + BAN_DURATION
  return banEnd > now.getTime() ? new Date(banEnd).toISOString() : null
}
