import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { faBoxOpen, faHeart, faList, faUsers } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectAdminReport } from '../../store/selectors'
import type { ChartItem } from '../../types/report'
import StatCard from '../../components/common/StatCard'
import BarChartCard from '../../components/admin/BarChartCard'

function AdminReportsPage() {
  const { t, i18n } = useTranslation()
  const { data } = useAppData()
  const isTr = i18n.language === 'tr'

  const report = useMemo(() => selectAdminReport(data), [data])

  const categoryItems: ChartItem[] = report.categories.map((item) => ({
    label: isTr ? item.nameTr : item.nameEn,
    value: item.count,
  }))
  const cityItems: ChartItem[] = report.cities.map((item) => ({ label: item.name, value: item.count }))
  const listingStatusItems: ChartItem[] = report.listingStatuses.map((item) => ({
    label: t(`status.${item.status}`),
    value: item.count,
  }))
  const orderStatusItems: ChartItem[] = report.orderStatuses.map((item) => ({
    label: t(`orderStatus.${item.status}`),
    value: item.count,
  }))

  return (
    <div className="flex flex-col gap-6">
      <title>{`${t('adminReports.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('adminReports.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('adminReports.subtitle')}</p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <StatCard icon={faList} label={t('adminReports.totals.listings')} value={report.totals.listings} />
        <StatCard icon={faUsers} label={t('adminReports.totals.users')} value={report.totals.users} />
        <StatCard icon={faBoxOpen} label={t('adminReports.totals.orders')} value={report.totals.orders} />
        <StatCard icon={faHeart} label={t('adminReports.totals.favorites')} value={report.totals.favorites} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2 items-start">
        <BarChartCard
          title={t('adminReports.byCategory')}
          items={categoryItems}
          valueLabel={t('adminReports.listings')}
        />
        <BarChartCard
          title={t('adminReports.byCity')}
          items={cityItems}
          valueLabel={t('adminReports.listings')}
        />
        <BarChartCard
          title={t('adminReports.listingStatus')}
          items={listingStatusItems}
          valueLabel={t('adminReports.listings')}
        />
        <BarChartCard
          title={t('adminReports.orderStatus')}
          items={orderStatusItems}
          valueLabel={t('adminReports.orders')}
        />
      </div>
    </div>
  )
}

export default AdminReportsPage