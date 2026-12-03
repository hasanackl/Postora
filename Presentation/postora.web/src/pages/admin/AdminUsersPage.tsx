import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faUsers } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { selectAdminUsers } from '../../store/selectors'
import { isUserRole, isUserStatusFilter } from '../../utils/userRules'
import type { AdminUserView, UserFilters } from '../../types/user'
import TextInput from '../../components/common/TextInput'
import SelectInput from '../../components/common/SelectInput'
import UserRow from '../../components/admin/UserRow'
import EmptyState from '../../components/common/EmptyState'
import ConfirmDialog from '../../components/common/ConfirmDialog'

function AdminUsersPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [deactivateTarget, setDeactivateTarget] = useState<AdminUserView | null>(null)

  if (!user) {
    return null
  }

  const adminId = user.id
  const roleParam = searchParams.get('role')
  const statusParam = searchParams.get('status')

  const filters: UserFilters = {
    query: searchParams.get('q') ?? '',
    role: isUserRole(roleParam) ? roleParam : 'all',
    status: isUserStatusFilter(statusParam) ? statusParam : 'all',
  }

  const users = selectAdminUsers(data, filters)

  function updateFilter(key: string, value: string) {
    const next = new URLSearchParams(searchParams)
    if (value && value !== 'all') next.set(key, value)
    else next.delete(key)
    setSearchParams(next, { replace: true })
  }

  function changeStatus(target: AdminUserView, isActive: boolean) {
    dispatch({ type: 'user/statusChanged', userId: target.id, adminId, isActive, date: new Date().toISOString() })
    toast.success(isActive ? 'toast.userActivated' : 'toast.userDeactivated')
  }

  function confirmDeactivate() {
    if (!deactivateTarget) return

    changeStatus(deactivateTarget, false)
    setDeactivateTarget(null)
  }

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('adminUsers.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('adminUsers.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('adminUsers.subtitle')}</p>
      </div>

      <div className="p-4 rounded-2xl bg-white border border-line grid gap-3 grid-cols-2 sm:grid-cols-[1fr_180px_180px]">
        <div className="col-span-2 sm:col-span-1">
          <TextInput
            type="search"
            label={t('adminUsers.search')}
            placeholder={t('adminUsers.searchPlaceholder')}
            value={filters.query}
            onChange={(e) => updateFilter('q', e.target.value)}
          />
        </div>
        <SelectInput
          label={t('adminUsers.role')}
          value={filters.role}
          onChange={(e) => updateFilter('role', e.target.value)}
        >
          <option value="all">{t('adminUsers.all')}</option>
          <option value="user">{t('sidebar.roleUser')}</option>
          <option value="admin">{t('sidebar.roleAdmin')}</option>
        </SelectInput>
        <SelectInput
          label={t('adminUsers.status')}
          value={filters.status}
          onChange={(e) => updateFilter('status', e.target.value)}
        >
          <option value="all">{t('adminUsers.all')}</option>
          <option value="active">{t('adminUsers.active')}</option>
          <option value="inactive">{t('adminUsers.inactive')}</option>
        </SelectInput>
      </div>

      <p className="text-sm text-muted" aria-live="polite">
        {t('adminUsers.resultCount', { count: users.length })}
      </p>

      {users.length === 0 ? (
        <EmptyState icon={faUsers} title={t('adminUsers.empty')} text={t('adminUsers.emptyText')} />
      ) : (
        <ul className="flex flex-col gap-3">
          {users.map((item) => (
            <UserRow
              key={item.id}
              user={item}
              onActivate={(target) => changeStatus(target, true)}
              onDeactivate={setDeactivateTarget}
            />
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={deactivateTarget !== null}
        title={t('adminUsers.deactivateTitle')}
        message={t('adminUsers.deactivateText', { name: deactivateTarget?.fullName ?? '' })}
        confirmLabel={t('adminUsers.deactivate')}
        tone="danger"
        onConfirm={confirmDeactivate}
        onCancel={() => setDeactivateTarget(null)}
      />
    </div>
  )
}

export default AdminUsersPage