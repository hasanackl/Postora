import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faClockRotateLeft } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectAuditLogs } from '../../store/selectors'
import { isAuditSort, isAuditTarget } from '../../utils/auditLog'
import { clampPage, getTotalPages, paginate, parsePage } from '../../utils/pagination'
import type { AuditSort, AuditTargetFilter } from '../../types/auditLog'
import SelectInput from '../../components/common/SelectInput'
import AuditLogItem from '../../components/admin/AuditLogItem'
import Pagination from '../../components/common/Pagination'
import EmptyState from '../../components/common/EmptyState'

const PAGE_SIZE = 10

function AdminAuditLogPage() {
  const { t } = useTranslation()
  const { data } = useAppData()
  const [searchParams, setSearchParams] = useSearchParams()

  const typeParam = searchParams.get('type')
  const sortParam = searchParams.get('sort')
  const target: AuditTargetFilter = isAuditTarget(typeParam) ? typeParam : 'all'
  const sort: AuditSort = isAuditSort(sortParam) ? sortParam : 'newest'

  const logs = selectAuditLogs(data, target, sort)
  const totalPages = getTotalPages(logs.length, PAGE_SIZE)
  const currentPage = clampPage(parsePage(searchParams.get('page')), totalPages)
  const pageLogs = paginate(logs, currentPage, PAGE_SIZE)

  function updateParam(key: string, value: string, defaultValue: string) {
    const next = new URLSearchParams(searchParams)
    if (value === defaultValue) next.delete(key)
    else next.set(key, value)
    next.delete('page')
    setSearchParams(next)
  }

  function changePage(page: number) {
    const next = new URLSearchParams(searchParams)
    if (page === 1) next.delete('page')
    else next.set('page', String(page))
    setSearchParams(next)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('auditLog.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('auditLog.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('auditLog.subtitle')}</p>
      </div>

      <div className="p-4 rounded-2xl bg-white border border-line grid gap-3 sm:grid-cols-2">
        <SelectInput
          label={t('auditLog.type')}
          value={target}
          onChange={(e) => updateParam('type', e.target.value, 'all')}
        >
          <option value="all">{t('auditLog.allTypes')}</option>
          <option value="listing">{t('auditLog.typeListing')}</option>
          <option value="user">{t('auditLog.typeUser')}</option>
          <option value="order">{t('auditLog.typeOrder')}</option>
        </SelectInput>
        <SelectInput
          label={t('auditLog.sort')}
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value, 'newest')}
        >
          <option value="newest">{t('auditLog.newest')}</option>
          <option value="oldest">{t('auditLog.oldest')}</option>
        </SelectInput>
      </div>

      <p className="text-sm text-muted" aria-live="polite">
        {t('auditLog.count', { count: logs.length })}
      </p>

      {logs.length === 0 ? (
        <EmptyState icon={faClockRotateLeft} title={t('auditLog.empty')} />
      ) : (
        <ul className="rounded-2xl bg-white border border-line divide-y divide-line">
          {pageLogs.map((log) => (
            <AuditLogItem key={log.id} log={log} />
          ))}
        </ul>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={changePage} />
    </div>
  )
}

export default AdminAuditLogPage