import { useTranslation } from 'react-i18next'
import type { Message } from '../../types/conversation'
import { formatPrice } from '../../utils/formatPrice'
import { formatDateTime } from '../../utils/date'
import type { ReactNode } from 'react'

type MessageBubbleProps = {
  message: Message
  isMine: boolean
  children?: ReactNode
}

function MessageBubble({ message, isMine, children }: MessageBubbleProps) {
  const { t, i18n } = useTranslation()
  const { offer } = message

  return (
    <li className={`max-w-[80%] flex flex-col gap-1 ${isMine ? 'self-end items-end' : 'self-start items-start'}`}>
      {offer ? (
        <div className="px-4 py-3 rounded-2xl border border-line bg-sand text-primary-dark">
          <p className="font-heading text-lg font-bold">{t('messages.offer', { price: formatPrice(offer.price) })}</p>
          <p className="text-sm">{t(`messages.offerStatus.${offer.status}`)}</p>
          {children}
        </div>
      ) : (
        <p
          className={`px-4 py-2.5 rounded-2xl whitespace-pre-wrap wrap-anywhere ${
            isMine ? 'bg-primary text-white' : 'bg-page'
          }`}
        >
          {message.text}
        </p>
      )}
      <span className="text-xs text-muted">{formatDateTime(message.createdDate, i18n.language)}</span>
    </li>
  )
}

export default MessageBubble
