import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheckDouble } from '@fortawesome/free-solid-svg-icons'
import { faBell } from '@fortawesome/free-regular-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { selectNotifications } from '../../store/selectors'
import type { NotificationView } from '../../types/notification'
import NotificationItem from '../../components/notifications/NotificationItem'
import EmptyState from '../../components/common/EmptyState'
import Button from '../../components/common/Button'

const tabClass = 'h-9 pointer-coarse:h-11 px-4 rounded-full text-sm font-medium inline-flex items-center gap-2'
const activeClass = 'bg-primary text-white'
const passiveClass = 'bg-white border border-line text-primary-dark hover:bg-mint'

function NotificationsPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()

  if (!user) {
    return null
  }

  const userId = user.id
  const notifications = selectNotifications(data, userId)
  const unread = notifications.filter((item) => !item.isRead)
  const showUnreadOnly = searchParams.get('filter') === 'unread'
  const visible = showUnreadOnly ? unread : notifications

  const tabs = [
    { unreadOnly: false, label: t('notifications.all'), count: notifications.length },
    { unreadOnly: true, label: t('notifications.unread'), count: unread.length },
  ]

  function changeFilter(unreadOnly: boolean) {
    setSearchParams(unreadOnly ? { filter: 'unread' } : {})
  }

  function openNotification(notification: NotificationView) {
    if (!notification.isRead) {
      dispatch({ type: 'notification/read', notificationId: notification.id })
    }
  }

  function markAllRead() {
    dispatch({ type: 'notification/allRead', userId })
    toast.success('toast.allNotificationsRead')
  }

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('notifications.title')} | Postora`}</title>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('notifications.title')}</h1>
          <p className="mt-1 text-sm text-muted">{t('notifications.subtitle')}</p>
        </div>
        <Button variant="secondary" onClick={markAllRead} disabled={unread.length === 0}>
          <FontAwesomeIcon icon={faCheckDouble} />
          {t('notifications.markAllRead')}
        </Button>
      </div>

      <div role="group" aria-label={t('notifications.filterLabel')} className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = tab.unreadOnly === showUnreadOnly

          return (
            <button
              key={tab.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => changeFilter(tab.unreadOnly)}
              className={`${tabClass} ${isActive ? activeClass : passiveClass}`}
            >
              {tab.label}
              <span className={`text-xs ${isActive ? 'text-white/80' : 'text-muted'}`}>{tab.count}</span>
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={faBell}
          title={showUnreadOnly ? t('notifications.emptyUnread') : t('notifications.empty')}
          text={showUnreadOnly ? undefined : t('notifications.emptyText')}
        />
      ) : (
        <ul className="flex flex-col gap-2.5">
          {visible.map((notification) => (
            <NotificationItem key={notification.id} notification={notification} onOpen={openNotification} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default NotificationsPage