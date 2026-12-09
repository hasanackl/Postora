import type { AppData } from '../types/appData'
import type { Appointment, AttendanceResult, Availability } from '../types/appointment'
import type { AppNotification, NotificationType } from '../types/notification'
import { nextId } from '../utils/nextId'
import {
  canCancelAppointment,
  canReportAttendance,
  getBanEnd,
  getFreeHours,
  isReminderDue,
  isUpcoming,
  isValidAvailability,
  toDateInput,
} from '../utils/appointmentRules'

function addNotification(
  notifications: AppNotification[],
  appointment: Pick<Appointment, 'listingId' | 'buyerId'>,
  userId: number,
  type: NotificationType,
  date: string,
  appointmentDate?: string,
): AppNotification[] {
  return [
    ...notifications,
    {
      id: nextId(notifications),
      userId,
      type,
      listingId: appointment.listingId,
      buyerId: appointment.buyerId,
      appointmentDate,
      isRead: false,
      createdDate: date,
    },
  ]
}

function findAppointmentListing(state: AppData, listingId: number | undefined) {
  const listing = state.listings.find((item) => item.id === listingId)
  const category = state.categories.find((item) => item.id === listing?.categoryId)
  const usesAppointments = listing?.status === 'approved' && category?.allowsOrder === false

  return usesAppointments ? listing : undefined
}

export function setAvailability(
  state: AppData,
  conversationId: number,
  userId: number,
  availability: Availability,
  date: string,
): AppData {
  const now = new Date(date)
  const conversation = state.conversations.find((item) => item.id === conversationId)

  if (!conversation || conversation.sellerId !== userId) return state
  if (!findAppointmentListing(state, conversation.listingId)) return state
  if (!isValidAvailability(availability, toDateInput(now))) return state
  if (getBanEnd(state.appointments, userId, now)) return state

  return {
    ...state,
    conversations: state.conversations.map((item) => (item.id === conversationId ? { ...item, availability } : item)),
    notifications: addNotification(state.notifications, conversation, conversation.buyerId, 'availabilitySet', date),
  }
}

export function bookAppointment(
  state: AppData,
  conversationId: number,
  userId: number,
  appointmentDate: string,
  date: string,
): AppData {
  const now = new Date(date)
  const conversation = state.conversations.find((item) => item.id === conversationId)
  const listing = findAppointmentListing(state, conversation?.listingId)

  if (!conversation?.availability || !listing || conversation.buyerId !== userId) return state

  const hasUpcoming = state.appointments.some(
    (item) => item.conversationId === conversationId && isUpcoming(item, now),
  )
  const isBanned =
    getBanEnd(state.appointments, userId, now) || getBanEnd(state.appointments, conversation.sellerId, now)
  if (hasUpcoming || isBanned) return state

  const takenDates = state.appointments
    .filter((item) => item.listingId === listing.id && item.status === 'scheduled')
    .map((item) => item.date)
  const picked = new Date(appointmentDate)
  const freeHours = getFreeHours(conversation.availability, toDateInput(picked), takenDates, now)
  if (!freeHours.includes(picked.getHours())) return state

  const appointment: Appointment = {
    id: nextId(state.appointments),
    conversationId,
    listingId: listing.id,
    buyerId: userId,
    sellerId: conversation.sellerId,
    date: appointmentDate,
    status: 'scheduled',
    reminderSent: false,
    createdDate: date,
  }

  return {
    ...state,
    appointments: [...state.appointments, appointment],
    notifications: addNotification(
      state.notifications,
      appointment,
      appointment.sellerId,
      'appointmentBooked',
      date,
      appointmentDate,
    ),
  }
}

export function cancelAppointment(state: AppData, appointmentId: number, userId: number, date: string): AppData {
  const appointment = state.appointments.find((item) => item.id === appointmentId)
  const isMember = appointment?.buyerId === userId || appointment?.sellerId === userId

  if (!appointment || !isMember || !canCancelAppointment(appointment, new Date(date))) return state

  const otherPartyId = userId === appointment.buyerId ? appointment.sellerId : appointment.buyerId

  return {
    ...state,
    appointments: state.appointments.map((item) =>
      item.id === appointmentId ? { ...item, status: 'cancelled' } : item,
    ),
    notifications: addNotification(
      state.notifications,
      appointment,
      otherPartyId,
      'appointmentCancelled',
      date,
      appointment.date,
    ),
  }
}

export function reportAttendance(
  state: AppData,
  appointmentId: number,
  userId: number,
  result: AttendanceResult,
  date: string,
): AppData {
  const appointment = state.appointments.find((item) => item.id === appointmentId)
  if (!appointment || !canReportAttendance(appointment, userId, new Date(date))) return state

  const isBuyer = userId === appointment.buyerId
  const otherPartyId = isBuyer ? appointment.sellerId : appointment.buyerId
  const changes = isBuyer ? { reportByBuyer: result } : { reportBySeller: result }

  let notifications = state.notifications
  if (result !== 'attended') {
    const type = result === 'noShow' ? 'appointmentNoShow' : 'appointmentLate'
    notifications = addNotification(notifications, appointment, otherPartyId, type, date, appointment.date)
  }

  return {
    ...state,
    appointments: state.appointments.map((item) => (item.id === appointmentId ? { ...item, ...changes } : item)),
    notifications,
  }
}

export function sendReminders(state: AppData, date: string): AppData {
  const now = new Date(date)
  const due = state.appointments.filter((item) => isReminderDue(item, now))
  if (due.length === 0) return state

  let notifications = state.notifications
  for (const appointment of due) {
    for (const userId of [appointment.buyerId, appointment.sellerId]) {
      notifications = addNotification(
        notifications,
        appointment,
        userId,
        'appointmentReminder',
        date,
        appointment.date,
      )
    }
  }

  return {
    ...state,
    appointments: state.appointments.map((item) =>
      due.includes(item) ? { ...item, reminderSent: true } : item,
    ),
    notifications,
  }
}
