import { useEffect, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPaperPlane, faTag } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import type { ConversationView } from '../../types/conversation'
import { controlClass, controlNormalClass } from '../../constants/formClasses'
import { canAnswerOffer, canSendOffer } from '../../utils/offerRules'
import Button from '../common/Button'
import MessageBubble from './MessageBubble'
import OfferActions from './OfferActions'
import OfferDialog from './OfferDialog'

type ChatBoxProps = {
  conversation: ConversationView
  userId: number
}

function ChatBox({ conversation, userId }: ChatBoxProps) {
  const { t } = useTranslation()
  const { dispatch } = useAppData()
  const toast = useToast()
  const location = useLocation()
  const [isOfferOpen, setIsOfferOpen] = useState(location.state?.openOffer === true)
  const [text, setText] = useState('')
  const listRef = useRef<HTMLUListElement>(null)
  const { id, listing, listingId, buyerId, messages, unreadCount } = conversation
  const isOnSale = listing?.status === 'approved'
  const canOffer = isOnSale && canSendOffer(messages, userId)

  useEffect(() => {
    if (unreadCount > 0) {
      dispatch({ type: 'conversation/read', conversationId: id, userId })
    }
  }, [dispatch, id, userId, unreadCount])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages.length])

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    dispatch({
      type: 'message/sent',
      message: { listingId, buyerId, senderId: userId, text: trimmed, date: new Date().toISOString() },
    })
    setText('')
  }

  function sendOffer(price: number) {
    dispatch({
      type: 'offer/sent',
      message: { listingId, buyerId, senderId: userId, text: '', date: new Date().toISOString() },
      price,
    })
    toast.success('toast.offerSent')
    setIsOfferOpen(false)
  }

  function answerOffer(messageId: number, status: 'accepted' | 'rejected') {
    dispatch({ type: 'offer/answered', messageId, userId, status, date: new Date().toISOString() })
    toast.success(status === 'accepted' ? 'toast.offerAccepted' : 'toast.offerRejected')
  }

  return (
    <div className="rounded-2xl bg-white border border-line">
      <ul
        ref={listRef}
        aria-label={t('messages.history')}
        className="h-[50vh] min-h-64 p-4 flex flex-col gap-3 overflow-y-auto"
      >
        {messages.length === 0 && <li className="m-auto text-sm text-muted">{t('messages.start')}</li>}
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} isMine={message.senderId === userId}>
            {isOnSale && canAnswerOffer(message, userId) && (
              <OfferActions
                onAnswer={(status) => answerOffer(message.id, status)}
                onCounter={() => setIsOfferOpen(true)}
              />
            )}
          </MessageBubble>
        ))}
      </ul>

      {listing && (
        <form onSubmit={handleSubmit} className="p-3 flex gap-2 border-t border-line">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            aria-label={t('messages.placeholder')}
            placeholder={t('messages.placeholder')}
            className={`h-11 px-3.5 min-w-0 ${controlClass} ${controlNormalClass}`}
          />
          {canOffer && (
            <Button variant="secondary" onClick={() => setIsOfferOpen(true)} aria-label={t('messages.makeOffer')}>
              <FontAwesomeIcon icon={faTag} />
              <span className="hidden sm:inline">{t('messages.makeOffer')}</span>
            </Button>
          )}
          <Button type="submit" disabled={!text.trim()} aria-label={t('messages.send')}>
            <FontAwesomeIcon icon={faPaperPlane} />
            <span className="hidden sm:inline">{t('messages.send')}</span>
          </Button>
        </form>
      )}

      {listing && canOffer && isOfferOpen && (
        <OfferDialog listingPrice={listing.price} onSubmit={sendOffer} onClose={() => setIsOfferOpen(false)} />
      )}
    </div>
  )
}

export default ChatBox