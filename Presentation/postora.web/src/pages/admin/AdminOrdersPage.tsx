import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faBoxOpen, faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { selectAdminOrders } from '../../store/selectors'
import { isOrderStatus } from '../../utils/orderRules'
import type { AdminOrderView, OrderFilter } from '../../types/order'
import AdminOrderCard from '../../components/admin/AdminOrderCard'
import ReasonDialog from '../../components/common/ReasonDialog'
import EmptyState from '../../components/common/EmptyState'

const FILTERS: OrderFilter[] = ['pending', 'approved', 'cancelled', 'all']

const tabClass = 'shrink-0 h-9 pointer-coarse:h-11 px-3.5 rounded-full text-sm font-medium whitespace-nowrap inline-flex items-center gap-2'
const activeClass = 'bg-primary text-white'
const passiveClass = 'bg-white border border-line text-primary-dark hover:bg-mint'

function AdminOrdersPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [cancelTarget, setCancelTarget] = useState<AdminOrderView | null>(null)

  if (!user) {
    return null
  }

  const adminId = user.id
  const statusParam = searchParams.get('status')
  let filter: OrderFilter = 'pending'
  if (statusParam === 'all') filter = 'all'
  else if (isOrderStatus(statusParam)) filter = statusParam

  const orders = selectAdminOrders(data, filter)

  function countOrders(item: OrderFilter) {
    if (item === 'all') return data.orders.length
    return data.orders.filter((order) => order.status === item).length
  }

  function changeFilter(item: OrderFilter) {
    setSearchParams(item === 'pending' ? {} : { status: item })
  }

  function approveOrder(order: AdminOrderView) {
    dispatch({ type: 'order/approved', orderId: order.id, adminId, date: new Date().toISOString() })
    toast.success('toast.orderApproved')
  }

  function cancelOrder(reason: string) {
    if (!cancelTarget) return

    dispatch({
      type: 'order/cancelledByAdmin',
      orderId: cancelTarget.id,
      adminId,
      reason,
      date: new Date().toISOString(),
    })
    toast.success('toast.orderCancelled')
    setCancelTarget(null)
  }

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('adminOrders.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('adminOrders.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('adminOrders.subtitle')}</p>
      </div>

      <div role="group" aria-label={t('adminOrders.filterLabel')} className="flex gap-2 overflow-x-auto no-scrollbar">
        {FILTERS.map((item) => {
          const isActive = item === filter

          return (
            <button
              key={item}
              type="button"
              aria-pressed={isActive}
              onClick={() => changeFilter(item)}
              className={`${tabClass} ${isActive ? activeClass : passiveClass}`}
            >
              {item === 'all' ? t('adminOrders.all') : t(`orderStatus.${item}`)}
              <span className={`text-xs ${isActive ? 'text-white/80' : 'text-muted'}`}>{countOrders(item)}</span>
            </button>
          )
        })}
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={filter === 'pending' ? faCircleCheck : faBoxOpen}
          title={filter === 'pending' ? t('adminOrders.emptyPending') : t('adminOrders.empty')}
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {orders.map((order) => (
            <AdminOrderCard key={order.id} order={order} onApprove={approveOrder} onCancel={setCancelTarget} />
          ))}
        </ul>
      )}

      {cancelTarget && (
        <ReasonDialog
          key={cancelTarget.id}
          title={t('adminOrders.cancelTitle')}
          message={t('adminOrders.cancelText', { title: cancelTarget.listingTitle })}
          label={t('adminOrders.cancelReasonLabel')}
          hint={t('adminOrders.cancelReasonHint')}
          submitLabel={t('adminOrders.cancel')}
          onSubmit={cancelOrder}
          onClose={() => setCancelTarget(null)}
        />
      )}
    </div>
  )
}

export default AdminOrdersPage