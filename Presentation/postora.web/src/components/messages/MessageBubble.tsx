import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTag } from '@fortawesome/free-solid-svg-icons'
import type { Message } from '../../types/conversation'
import { formatPrice } from '../../utils/formatPrice'
import { formatDateTime } from '../../utils/date'
import { toPossessive } from '../../utils/possessive'
import type { ReactNode } from 'react'
import { getInitials } from '../../utils/getInitials'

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
  const bubbleClass = isMine
    ? 'bg-primary text-white rounded-br-md'
    : 'bg-white border border-line shadow-sm rounded-bl-md'

  return (
    <li className={`max-w-[85%] sm:max-w-[75%] flex items-end gap-2 ${isMine ? 'self-end' : 'self-start'}`}>
      {!isMine && (
        <span className="w-8 h-8 shrink-0 mb-5 rounded-full bg-sage text-primary-dark grid place-items-center text-[11px] font-bold">
          {getInitials(senderName)}
        </span>
      )}

      <div className={`min-w-0 flex flex-col gap-1 ${isMine ? 'items-end' : 'items-start'}`}>
        {offer ? (
          <div className={`px-4 py-3 rounded-2xl ring-2 ring-peach ${bubbleClass}`}>
            <p className="font-medium">
              <span className={`w-6 h-6 mr-2 inline-grid place-items-center rounded-full text-xs ${isMine ? 'bg-white/20' : 'bg-sand text-accent'}`}>
                <FontAwesomeIcon icon={faTag} />
              </span>
              {t(isCounter ? 'messages.counterOfferBy' : 'messages.offerBy', {
                owner: toPossessive(senderName, i18n.language),
                price: formatPrice(offer.price),
              })}
            </p>
            <p className="mt-1 text-sm opacity-80">{t(`messages.offerStatus.${offer.status}`)}</p>
          </div>
        ) : (
          <p className={`px-4 py-2.5 rounded-2xl whitespace-pre-wrap wrap-anywhere ${bubbleClass}`}>{message.text}</p>
        )}
        {children}
        <span className="px-1 text-[11px] text-muted">{formatDateTime(message.createdDate, i18n.language)}</span>
      </div>
    </li>
  )
}

export default MessageBubble
