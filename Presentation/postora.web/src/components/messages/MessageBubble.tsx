import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTag } from '@fortawesome/free-solid-svg-icons'
import type { Message } from '../../types/conversation'
import { formatPrice } from '../../utils/formatPrice'
import { formatDateTime } from '../../utils/date'
import { toPossessive } from '../../utils/possessive'
import type { ReactNode } from 'react'

type MessageBubbleProps = {
  message: Message
  isMine: boolean
  senderName: string
  isCounter: boolean
  children?: ReactNode
}

function MessageBubble({ message, isMine, senderName, isCounter, children }: MessageBubbleProps) {
  const { t, i18n } = useTranslation()
  const { offer } = message
  const bubbleClass = isMine ? 'bg-primary text-white' : 'bg-page'

  return (
    <li className={`max-w-[80%] flex flex-col gap-1 ${isMine ? 'self-end items-end' : 'self-start items-start'}`}>
      {offer ? (
        <div className={`px-4 py-2.5 rounded-2xl ${bubbleClass}`}>
          <p>
            <FontAwesomeIcon icon={faTag} className="mr-2" />
            {t(isCounter ? 'messages.counterOfferBy' : 'messages.offerBy', {
              owner: toPossessive(senderName, i18n.language),
              price: formatPrice(offer.price),
            })}
          </p>
          <p className="text-sm opacity-80">{t(`messages.offerStatus.${offer.status}`)}</p>
        </div>
      ) : (
        <p className={`px-4 py-2.5 rounded-2xl whitespace-pre-wrap wrap-anywhere ${bubbleClass}`}>{message.text}</p>
      )}
      {children}
      <span className="text-xs text-muted">{formatDateTime(message.createdDate, i18n.language)}</span>
    </li>
  )
}

export default MessageBubble
