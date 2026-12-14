import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { faComments } from '@fortawesome/free-regular-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { selectConversation } from '../../store/conversationSelectors'
import { formatPrice } from '../../utils/formatPrice'
import EmptyState from '../../components/common/EmptyState'
import ChatBox from '../../components/messages/ChatBox'
import DealBox from '../../components/messages/DealBox'
import AppointmentBox from '../../components/appointments/AppointmentBox'
import { getInitials } from '../../utils/getInitials'

function ConversationPage() {
  const { t } = useTranslation()
  const { listingId, buyerId } = useParams()
  const { user } = useAuth()
  const { data } = useAppData()

  if (!user) {
    return null
  }

  const conversation = selectConversation(data, Number(listingId), Number(buyerId), user.id)

  if (!conversation) {
    return <EmptyState icon={faComments} title={t('messages.notFound')} />
  }

  const { listing, otherPartyName } = conversation

  return (
    <div className="flex flex-col gap-4">
      <title>{`${otherPartyName} | Postora`}</title>

      <div className="p-3 sm:p-4 flex items-center gap-3 sm:gap-4 rounded-2xl bg-white border border-line shadow-sm">
        <Link
          to="/messages"
          aria-label={t('messages.title')}
          title={t('messages.title')}
          className="w-10 h-10 shrink-0 grid place-items-center rounded-full bg-page text-primary transition hover:bg-mint"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </Link>

        <span className="w-12 h-12 shrink-0 rounded-full bg-primary text-sand grid place-items-center font-heading font-bold">
          {getInitials(otherPartyName)}
        </span>

        <div className="flex-1 min-w-0">
          <h1 className="font-heading text-xl font-bold truncate">{otherPartyName}</h1>
          {listing ? (
            <Link to={`/listings/${listing.id}`} className="block text-sm text-muted truncate hover:underline">
              {listing.title} · <span className="font-semibold text-primary">{formatPrice(listing.price)}</span>
            </Link>
          ) : (
            <p className="text-sm text-muted">{t('messages.deletedListing')}</p>
          )}
        </div>

        {listing?.photos[0] && (
          <img src={listing.photos[0]} alt="" className="hidden sm:block w-14 h-14 shrink-0 rounded-xl object-cover" />
        )}
      </div>

      <DealBox listingId={conversation.listingId} userId={user.id} />
      <AppointmentBox conversation={conversation} userId={user.id} />
      <ChatBox conversation={conversation} userId={user.id} />
    </div>
  )
}

export default ConversationPage