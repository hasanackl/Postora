import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBoxOpen, faCircleCheck, faClock, faUsers } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { selectAdminDashboard } from '../../store/selectors'
import { formatRelativeDay } from '../../utils/date'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON, getCategoryColors } from '../../constants/categoryIcons'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'

const PENDING_PREVIEW_COUNT = 5

const boxClass = 'p-5 rounded-2xl bg-white border border-line'

function AdminDashboardPage() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const { data } = useAppData()
  const isTr = i18n.language === 'tr'

  const dashboard = selectAdminDashboard(data, PENDING_PREVIEW_COUNT)
  const firstName = user?.fullName.split(' ')[0] ?? ''

  return (
    <div className="flex flex-col gap-6">
      <title>{`${t('adminDashboard.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">
          {t('adminDashboard.greeting', { name: firstName })}
        </h1>
        <p className="mt-1 text-sm text-muted">{t('adminDashboard.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={faClock}
          label={t('adminDashboard.stats.pendingListings')}
          value={dashboard.pendingListingCount}
          to="/admin/listings?status=pending"
        />
        <StatCard
          icon={faCircleCheck}
          label={t('adminDashboard.stats.approvedListings')}
          value={dashboard.approvedListingCount}
          to="/admin/listings?status=approved"
        />
        <StatCard
          icon={faUsers}
          label={t('adminDashboard.stats.activeUsers')}
          value={dashboard.activeUserCount}
          to="/admin/users"
        />
        <StatCard
          icon={faBoxOpen}
          label={t('adminDashboard.stats.pendingOrders')}
          value={dashboard.pendingOrderCount}
          to="/admin/orders?status=pending"
        />
      </div>

      <div className="grid xl:grid-cols-[2fr_1fr] gap-5 items-start">
        <section className={boxClass}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-heading text-lg font-bold">{t('adminDashboard.pendingTitle')}</h2>
            {dashboard.pendingListingCount > 0 && (
              <Link to="/admin/listings?status=pending" className="text-sm font-semibold text-primary hover:underline">
                {t('adminDashboard.reviewAll')}
              </Link>
            )}
          </div>

          {dashboard.pendingListings.length === 0 ? (
            <p className="flex items-center gap-2.5 p-4 rounded-xl bg-mint text-sm text-primary-dark">
              <FontAwesomeIcon icon={faCircleCheck} />
              {t('adminDashboard.noPending')}
            </p>
          ) : (
            <ul className="flex flex-col divide-y divide-line">
              {dashboard.pendingListings.map((listing) => {
                const colors = getCategoryColors(listing.categoryIcon)
                const photo = listing.photos[0]

                return (
                  <li key={listing.id} className="py-3 first:pt-0 last:pb-0">
                    <Link to="/admin/listings?status=pending" className="group flex items-center gap-3.5">
                      <span
                        className={`w-14 h-12 shrink-0 rounded-xl overflow-hidden grid place-items-center text-lg ${colors.softClass} ${colors.textClass}`}
                      >
                        {photo ? (
                          <img src={photo} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <FontAwesomeIcon icon={CATEGORY_ICONS[listing.categoryIcon] ?? DEFAULT_CATEGORY_ICON} />
                        )}
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block font-medium truncate group-hover:underline">{listing.title}</span>
                        <span className="block text-sm text-muted truncate">
                          {listing.ownerName} · {isTr ? listing.categoryNameTr : listing.categoryNameEn} ·{' '}
                          {formatRelativeDay(listing.updatedDate, t)}
                        </span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section className={boxClass}>
          <h2 className="font-heading text-lg font-bold mb-4">{t('adminDashboard.statusTitle')}</h2>
          <ul className="flex flex-col gap-2">
            {dashboard.statusCounts.map(({ status, count }) => (
              <li key={status}>
                <Link
                  to={`/admin/listings?status=${status}`}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-page transition-colors"
                >
                  <StatusBadge status={status} />
                  <span className="font-heading text-lg font-bold tabular-nums">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default AdminDashboardPage