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
import { canAnswerOffer, canSendOffer, canConfirmOffer, isCounterOffer } from '../../utils/offerRules'
import Button from '../common/Button'
import MessageBubble from './MessageBubble'
import OfferActions from './OfferActions'
import OfferDialog from './OfferDialog'
import QuickReplies from './QuickReplies'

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
  const { id, listing, listingId, buyerId, sellerId, buyerName, sellerName, messages, unreadCount } = conversation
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

  function sendText(messageText: string) {
    dispatch({
      type: 'message/sent',
      message: { listingId, buyerId, senderId: userId, text: messageText, date: new Date().toISOString() },
    })
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    sendText(trimmed)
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

  function answerOffer(messageId: number, status: 'accepted' | 'rejected', isConfirm: boolean) {
    dispatch({ type: 'offer/answered', messageId, userId, status, date: new Date().toISOString() })

    if (status === 'rejected') {
      toast.success('toast.offerRejected')
    } else {
      toast.success(isConfirm ? 'toast.offerConfirmed' : 'toast.offerAccepted')
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-white border border-line shadow-sm">
      <ul
        ref={listRef}
        aria-label={t('messages.history')}
        className="h-[55vh] min-h-72 p-4 sm:p-5 flex flex-col gap-3.5 overflow-y-auto bg-page [background-image:radial-gradient(rgb(14_77_60/0.06)_1px,transparent_1px)] [background-size:18px_18px]"
      >
        {messages.length === 0 && (
          <li className="m-auto px-4 py-2 rounded-full bg-white text-sm text-muted shadow-sm">{t('messages.start')}</li>
        )}
        {messages.map((message) => {
          const isConfirm = canConfirmOffer(message, userId)

          return (
            <MessageBubble
              key={message.id}
              message={message}
              isMine={message.senderId === userId}
              senderName={message.senderId === buyerId ? buyerName : sellerName}
              isCounter={isCounterOffer(messages, message)}
            >
              {isOnSale && (isConfirm || canAnswerOffer(message, userId)) && (
                <OfferActions
                  isConfirm={isConfirm}
                  onAnswer={(status) => answerOffer(message.id, status, isConfirm)}
                  onCounter={() => setIsOfferOpen(true)}
                />
              )}
            </MessageBubble>
          )
        })}
      </ul>

      {listing && <QuickReplies isSeller={userId === sellerId} onPick={sendText} />}

      {listing && (
        <form onSubmit={handleSubmit} className="p-3 flex gap-2 bg-white">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            aria-label={t('messages.placeholder')}
            placeholder={t('messages.placeholder')}
            className={`h-11 px-4 min-w-0 rounded-full! ${controlClass} ${controlNormalClass}`}
          />
          {canOffer && (
            <Button
              variant="secondary"
              onClick={() => setIsOfferOpen(true)}
              aria-label={t('messages.makeOffer')}
              className="shrink-0 whitespace-nowrap"
            >
              <FontAwesomeIcon icon={faTag} />
              <span className="hidden sm:inline">{t('messages.makeOffer')}</span>
            </Button>
          )}
          <Button type="submit" disabled={!text.trim()} aria-label={t('messages.send')} className="shrink-0">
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