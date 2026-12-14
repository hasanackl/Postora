import { useTranslation } from 'react-i18next'
import { faComments } from '@fortawesome/free-regular-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { selectConversations } from '../../store/conversationSelectors'
import EmptyState from '../../components/common/EmptyState'
import ConversationRow from '../../components/messages/ConversationRow'

function MessagesPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data } = useAppData()

  if (!user) {
    return null
  }

  const conversations = selectConversations(data, user.id)

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('messages.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('messages.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('messages.subtitle')}</p>
      </div>

      {conversations.length === 0 ? (
        <EmptyState icon={faComments} title={t('messages.empty')} text={t('messages.emptyText')} />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {conversations.map((conversation) => (
            <ConversationRow key={conversation.id} conversation={conversation} userId={user.id} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default MessagesPage