import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faList, faBoxOpen } from '@fortawesome/free-solid-svg-icons'
import { faHeart, faBell } from '@fortawesome/free-regular-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { selectUserDashboard } from '../../store/selectors'
import StatCard from '../../components/common/StatCard'
import StatusBadge from '../../components/common/StatusBadge'
import { getButtonClass } from '../../constants/buttonStyles'
import { useNow } from '../../hooks/useNow'
import { selectUpcomingAppointments } from '../../store/appointmentSelectors'
import UpcomingAppointments from '../../components/appointments/UpcomingAppointments'

function DashboardPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data } = useAppData()
  const now = useNow()

  if (!user) {
    return null
  }

  const dashboard = selectUserDashboard(data, user.id)
  const firstName = user.fullName.split(' ')[0]

  return (
    <div className="flex flex-col gap-6">
      <title>{`${t('dashboard.title')} | Postora`}</title>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">
            {t('dashboard.greeting', { name: firstName })}
          </h1>
          <p className="mt-1 text-sm text-muted">{t('dashboard.subtitle')}</p>
        </div>
        <Link to="/my-listings/new" className={`${getButtonClass('accent')} gap-2`}>
          <FontAwesomeIcon icon={faPlus} />
          {t('userNav.newListing')}
        </Link>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <StatCard icon={faList} label={t('dashboard.stats.listings')} value={dashboard.listingCount} to="/my-listings" />
        <StatCard icon={faHeart} label={t('dashboard.stats.favorites')} value={dashboard.favoriteCount} to="/favorites" />
        <StatCard icon={faBoxOpen} label={t('dashboard.stats.orders')} value={dashboard.orderCount} to="/orders" />
        <StatCard
          icon={faBell}
          label={t('dashboard.stats.notifications')}
          value={dashboard.unreadNotificationCount}
          to="/notifications"
        />
      </div>

      <UpcomingAppointments appointments={selectUpcomingAppointments(data, user.id, now)} />

      <section className="p-5 rounded-2xl bg-white border border-line">
        <h2 className="font-heading text-lg font-bold mb-4">{t('dashboard.statusTitle')}</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {dashboard.statusCounts.map(({ status, count }) => (
            <li key={status}>
              <Link
                to={`/my-listings?status=${status}`}
                className="h-full flex flex-col items-start gap-2 p-3 rounded-xl bg-page hover:bg-mint transition-colors"
              >
                <StatusBadge status={status} />
                <span className="font-heading text-xl font-bold">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default DashboardPage