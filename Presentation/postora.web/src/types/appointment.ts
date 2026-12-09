export type Availability = {
  startDate: string
  endDate: string
  startHour: number
  endHour: number
}

export type AttendanceResult = 'attended' | 'late' | 'noShow'

export type AppointmentStatus = 'scheduled' | 'cancelled'

export type Appointment = {
  id: number
  conversationId: number
  listingId: number
  buyerId: number
  sellerId: number
  date: string
  status: AppointmentStatus
  reportByBuyer?: AttendanceResult
  reportBySeller?: AttendanceResult
  reminderSent: boolean
  createdDate: string
}

export type AttendanceStats = {
  total: number
  noShow: number
  late: number
}

export type UpcomingAppointment = {
  id: number
  date: string
  listingTitle: string
  otherPartyName: string
  link: string
}