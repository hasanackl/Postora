import { useEffect, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import type { ConversationView } from '../../types/conversation'
import { controlClass, controlNormalClass } from '../../constants/formClasses'
import Button from '../common/Button'
import MessageBubble from './MessageBubble'

type ChatBoxProps = {
  conversation: ConversationView
  userId: number
}

function ChatBox({ conversation, userId }: ChatBoxProps) {
  const { t } = useTranslation()
  const { dispatch } = useAppData()
  const [text, setText] = useState('')
  const listRef = useRef<HTMLUListElement>(null)
  const { id, listing, listingId, buyerId, messages, unreadCount } = conversation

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

  return (
    <div className="rounded-2xl bg-white border border-line">
      <ul
        ref={listRef}
        aria-label={t('messages.history')}
        className="h-[50vh] min-h-64 p-4 flex flex-col gap-3 overflow-y-auto"
      >
        {messages.length === 0 && <li className="m-auto text-sm text-muted">{t('messages.start')}</li>}
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} isMine={message.senderId === userId} />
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
          <Button type="submit" disabled={!text.trim()} aria-label={t('messages.send')}>
            <FontAwesomeIcon icon={faPaperPlane} />
            <span className="hidden sm:inline">{t('messages.send')}</span>
          </Button>
        </form>
      )}
    </div>
  )
}

export default ChatBox