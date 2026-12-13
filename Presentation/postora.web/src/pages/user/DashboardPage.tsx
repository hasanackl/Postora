import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faList, faBoxOpen, faChartPie } from '@fortawesome/free-solid-svg-icons'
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
import WelcomeBanner from '../../components/dashboard/WelcomeBanner'
import { getInitials } from '../../utils/getInitials'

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

      <WelcomeBanner
        title={t('dashboard.greeting', { name: firstName })}
        text={t('dashboard.subtitle')}
        initials={getInitials(user.fullName)}
      >
        <Link to="/my-listings/new" className={`${getButtonClass('accent')} gap-2 shadow-lg`}>
          <FontAwesomeIcon icon={faPlus} />
          {t('userNav.newListing')}
        </Link>
      </WelcomeBanner>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <StatCard icon={faList} label={t('dashboard.stats.listings')} value={dashboard.listingCount} to="/my-listings" />
        <StatCard icon={faHeart} label={t('dashboard.stats.favorites')} value={dashboard.favoriteCount} to="/favorites" tone="rose"/>
        <StatCard icon={faBoxOpen} label={t('dashboard.stats.orders')} value={dashboard.orderCount} to="/orders" tone="orange"/>
        <StatCard
          icon={faBell}
          label={t('dashboard.stats.notifications')}
          value={dashboard.unreadNotificationCount}
          to="/notifications"
          tone="sky"
        />
      </div>

      <UpcomingAppointments appointments={selectUpcomingAppointments(data, user.id, now)} />

      <section className="p-5 rounded-2xl bg-white border border-line shadow-sm">
        <h2 className="mb-4 flex items-center gap-2.5 font-heading text-lg font-bold">
          <span className="w-8 h-8 rounded-lg bg-mint text-primary grid place-items-center text-sm">
            <FontAwesomeIcon icon={faChartPie} />
          </span>
          {t('dashboard.statusTitle')}
        </h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
          {dashboard.statusCounts.map(({ status, count }) => (
            <li key={status}>
              <Link
                to={`/my-listings?status=${status}`}
                className="h-full flex flex-col items-start gap-2 p-3 rounded-xl border border-transparent bg-page transition hover:bg-white hover:border-line hover:shadow-md"
              >
                <StatusBadge status={status} />
                <span className="font-heading text-2xl font-bold">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default DashboardPage