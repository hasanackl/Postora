import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PanelNav from './PanelNav'
import { ADMIN_NAV_ITEMS } from '../../constants/navigation'

function AdminLayout() {
  const { t } = useTranslation()

  return (
    <div className="page-container pt-7 pb-14 flex flex-col lg:flex-row gap-6">
      <aside className="hidden lg:block w-60 shrink-0">
        <div className="bg-white border border-line rounded-2xl p-2 lg:sticky lg:top-4">
          <PanelNav items={ADMIN_NAV_ITEMS} label={t('adminNav.label')} />
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  )
}

export default AdminLayout