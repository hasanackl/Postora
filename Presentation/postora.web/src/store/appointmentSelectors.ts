import type { AppData } from '../types/appData'
import type { UpcomingAppointment } from '../types/appointment'
import { isUpcoming } from '../utils/appointmentRules'

export function selectUpcomingAppointments(data: AppData, userId: number, now: Date): UpcomingAppointment[] {
  return data.appointments
    .filter((item) => (item.buyerId === userId || item.sellerId === userId) && isUpcoming(item, now))
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((item) => {
      const otherPartyId = item.buyerId === userId ? item.sellerId : item.buyerId

      return {
        id: item.id,
        date: item.date,
        listingTitle: data.listings.find((listing) => listing.id === item.listingId)?.title ?? '',
        otherPartyName: data.users.find((user) => user.id === otherPartyId)?.fullName ?? '',
        link: `/messages/${item.listingId}/${item.buyerId}`,
      }
    })
}