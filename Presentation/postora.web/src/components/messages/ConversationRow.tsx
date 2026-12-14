import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { ConversationView } from '../../types/conversation'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from '../../constants/categoryIcons'
import { formatPrice } from '../../utils/formatPrice'
import { formatRelativeDay } from '../../utils/date'
import { toPossessive } from '../../utils/possessive'
import { isCounterOffer } from '../../utils/offerRules'

type ConversationRowProps = {
  conversation: ConversationView
  userId: number
}

function ConversationRow({ conversation, userId }: ConversationRowProps) {
  const { t, i18n } = useTranslation()
  const { listing, unreadCount } = conversation
  const lastMessage = conversation.messages.at(-1)
  const photo = listing?.photos[0]
  const senderName = lastMessage?.senderId === conversation.buyerId ? conversation.buyerName : conversation.sellerName
  const preview = lastMessage?.offer
    ? t(isCounterOffer(conversation.messages, lastMessage) ? 'messages.counterOfferBy' : 'messages.offerBy', {
        owner: toPossessive(senderName, i18n.language),
        price: formatPrice(lastMessage.offer.price),
      })
    : lastMessage?.text
  const isUnread = unreadCount > 0
  const isMine = lastMessage?.senderId === userId

  return (
    <li>
      <Link
        to={`/messages/${conversation.listingId}/${conversation.buyerId}`}
        className={`relative p-4 flex items-center gap-4 rounded-2xl border shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
          isUnread ? 'bg-mint/60 border-sage' : 'bg-white border-line hover:border-sage'
        }`}
      >
        {isUnread && <span className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-accent" />}

        <span className="w-14 h-14 shrink-0 rounded-xl overflow-hidden bg-white border border-line grid place-items-center text-xl text-primary">
          {photo ? (
            <img src={photo} alt="" className="w-full h-full object-cover" />
          ) : (
            <FontAwesomeIcon icon={CATEGORY_ICONS[conversation.categoryIcon] ?? DEFAULT_CATEGORY_ICON} />
          )}
        </span>

        <span className="flex-1 min-w-0 flex flex-col">
          <span className={`truncate ${isUnread ? 'font-bold' : 'font-medium'}`}>{conversation.otherPartyName}</span>
          <span className="text-sm text-muted truncate">{listing?.title ?? t('messages.deletedListing')}</span>
          <span className={`text-sm truncate ${isUnread ? 'font-semibold text-ink' : 'text-muted'}`}>
            {isMine ? t('messages.you', { text: preview }) : preview}
          </span>
        </span>

        <span className="shrink-0 flex flex-col items-end gap-1.5">
          {lastMessage && (
            <span className={`text-xs ${isUnread ? 'font-semibold text-accent' : 'text-muted'}`}>
              {formatRelativeDay(lastMessage.createdDate, t)}
            </span>
          )}
          {isUnread && (
            <span className="min-w-5 h-5 px-1.5 rounded-full bg-accent text-white text-xs font-bold grid place-items-center">
              {unreadCount}
            </span>
          )}
        </span>
      </Link>
    </li>
  )
}

export default ConversationRow