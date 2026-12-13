import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PanelNav from './PanelNav'
import { USER_NAV_ITEMS } from '../../constants/navigation'
import { useAuth } from '../../hooks/useAuth'
import { getInitials } from '../../utils/getInitials'
import { ROLE_LABEL_KEYS } from '../../constants/access'

function UserLayout() {
  const { t } = useTranslation()
  const { user } = useAuth()

  return (
    <div className="page-container pt-7 pb-14 flex flex-col lg:flex-row gap-6">
      <aside className="hidden lg:block w-60 shrink-0">
        <div className="bg-white border border-line rounded-2xl p-2 shadow-sm lg:sticky lg:top-4">
          {user && (
            <div className="mb-2 p-3 flex items-center gap-3 rounded-xl bg-mint">
              <span className="w-10 h-10 shrink-0 rounded-full bg-primary text-sand grid place-items-center font-heading font-bold">
                {getInitials(user.fullName)}
              </span>
              <div className="min-w-0">
                <p className="font-heading font-bold truncate">{user.fullName}</p>
                <p className="text-xs text-muted">{t(ROLE_LABEL_KEYS[user.role])}</p>
              </div>
            </div>
          )}
          <PanelNav items={USER_NAV_ITEMS} label={t('userNav.label')} />
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  )
}

export default UserLayout