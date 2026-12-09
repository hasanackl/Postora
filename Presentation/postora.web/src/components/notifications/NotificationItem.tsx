import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { NotificationView } from '../../types/notification'
import { formatRelativeDay, formatDateTime } from '../../utils/date'
import { NOTIFICATION_STYLES } from '../../constants/notifications'

type NotificationItemProps = {
  notification: NotificationView
  onOpen: (notification: NotificationView) => void
}

function NotificationItem({ notification, onOpen }: NotificationItemProps) {
  const { t, i18n } = useTranslation()
  const style = NOTIFICATION_STYLES[notification.type]

  return (
    <li>
      <Link
        to={notification.link}
        onClick={() => onOpen(notification)}
        className={`flex items-start gap-3.5 p-4 rounded-2xl border transition-colors ${
          notification.isRead ? 'bg-white border-line hover:bg-page' : 'bg-mint/40 border-sage hover:bg-mint'
        }`}
      >
        <span className={`w-10 h-10 shrink-0 rounded-xl grid place-items-center ${style.className}`}>
          <FontAwesomeIcon icon={style.icon} />
        </span>

        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <p className={notification.isRead ? '' : 'font-medium'}>
            {t(`notifications.types.${notification.type}`, { title: notification.listingTitle })}
          </p>
          {notification.note && <p className="text-sm text-muted">{notification.note}</p>}
          {notification.appointmentDate && (
            <p className="text-sm text-muted">{formatDateTime(notification.appointmentDate, i18n.language)}</p>
          )}
          <p className="text-xs text-muted">{formatRelativeDay(notification.createdDate, t)}</p>
        </div>

        {!notification.isRead && (
          <span className="mt-1.5 w-2.5 h-2.5 shrink-0 rounded-full bg-accent">
            <span className="sr-only">{t('notifications.unread')}</span>
          </span>
        )}
      </Link>
    </li>
  )
}

export default NotificationItem