import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBan, faCircleCheck, faUserCheck, faUserShield, faUserSlash } from '@fortawesome/free-solid-svg-icons'
import type { AdminUserView } from '../../types/user'
import { ROLE_LABEL_KEYS } from '../../constants/access'
import { canChangeUserStatus } from '../../utils/userRules'
import { formatDate } from '../../utils/date'
import { formatPhone } from '../../utils/formatPhone'
import { getInitials } from '../../utils/getInitials'
import Badge from '../common/Badge'
import Button from '../common/Button'

type UserRowProps = {
  user: AdminUserView
  onActivate: (user: AdminUserView) => void
  onDeactivate: (user: AdminUserView) => void
}

function UserRow({ user, onActivate, onDeactivate }: UserRowProps) {
  const { t, i18n } = useTranslation()
  const isAdmin = user.role === 'admin'

  return (
    <li className="p-4 rounded-2xl bg-white border border-line flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex gap-4 flex-1 min-w-0">
        <span
          aria-hidden="true"
          className={`w-12 h-12 shrink-0 rounded-full grid place-items-center font-heading font-bold ${
            user.isActive ? 'bg-mint text-primary-dark' : 'bg-page text-muted'
          }`}
        >
          {getInitials(user.fullName)}
        </span>

        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-medium">{user.fullName}</h2>
            <Badge tone={isAdmin ? 'primary' : 'muted'} icon={isAdmin ? faUserShield : undefined}>
              {t(ROLE_LABEL_KEYS[user.role])}
            </Badge>
            {user.isActive ? (
              <Badge tone="mint" icon={faCircleCheck}>
                {t('adminUsers.active')}
              </Badge>
            ) : (
              <Badge tone="accent" icon={faBan}>
                {t('adminUsers.inactive')}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted break-all">
            {user.email} · {formatPhone(user.phone)}
          </p>
          <p className="text-sm text-muted">
            {user.cityName} · {t('adminUsers.memberSince', { date: formatDate(user.createdDate, i18n.language) })} ·{' '}
            {t('adminUsers.listingCount', { count: user.listingCount })}
          </p>
        </div>
      </div>

      {canChangeUserStatus(user) && (
        <div className="sm:ml-auto flex justify-end">
          {user.isActive ? (
            <Button variant="secondary" size="sm" onClick={() => onDeactivate(user)}>
              <FontAwesomeIcon icon={faUserSlash} />
              {t('adminUsers.deactivate')}
            </Button>
          ) : (
            <Button size="sm" onClick={() => onActivate(user)}>
              <FontAwesomeIcon icon={faUserCheck} />
              {t('adminUsers.activate')}
            </Button>
          )}
        </div>
      )}
    </li>
  )
}

export default UserRow
