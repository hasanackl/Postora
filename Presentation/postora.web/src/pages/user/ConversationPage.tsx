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

      <Link to="/messages" className="self-start text-sm font-semibold text-primary hover:underline">
        <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
        {t('messages.title')}
      </Link>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{otherPartyName}</h1>
        {listing ? (
          <Link to={`/listings/${listing.id}`} className="text-sm text-muted hover:underline">
            {listing.title} · {formatPrice(listing.price)}
          </Link>
        ) : (
          <p className="text-sm text-muted">{t('messages.deletedListing')}</p>
        )}
      </div>

      <DealBox listingId={conversation.listingId} userId={user.id} />
      <AppointmentBox conversation={conversation} userId={user.id} />
      <ChatBox conversation={conversation} userId={user.id} />
    </div>
  )
}

export default ConversationPage