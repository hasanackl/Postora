import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faBoxOpen } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { selectOrders } from '../../store/selectors'
import type { OrderRole, OrderView } from '../../types/order'
import { getButtonClass } from '../../constants/buttonStyles'
import OrderRow from '../../components/orders/OrderRow'
import ReviewDialog from '../../components/orders/ReviewDialog'
import EmptyState from '../../components/common/EmptyState'
import ConfirmDialog from '../../components/common/ConfirmDialog'

const TABS: { role: OrderRole; labelKey: string }[] = [
  { role: 'buyer', labelKey: 'orders.purchases' },
  { role: 'seller', labelKey: 'orders.sales' },
]

const tabClass = 'h-9 pointer-coarse:h-11 px-4 rounded-full text-sm font-medium inline-flex items-center gap-2'
const activeClass = 'bg-primary text-white'
const passiveClass = 'bg-white border border-line text-primary-dark hover:bg-mint'

function OrdersPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [cancelTarget, setCancelTarget] = useState<OrderView | null>(null)
  const [reviewTarget, setReviewTarget] = useState<OrderView | null>(null)

  if (!user) {
    return null
  }

  const userId = user.id
  const role: OrderRole = searchParams.get('tab') === 'sales' ? 'seller' : 'buyer'
  const purchases = selectOrders(data, user.id, 'buyer')
  const sales = selectOrders(data, user.id, 'seller')
  const orders = role === 'buyer' ? purchases : sales

  function changeTab(nextRole: OrderRole) {
    setSearchParams(nextRole === 'seller' ? { tab: 'sales' } : {})
  }

  function confirmCancel() {
    if (!cancelTarget) return

    dispatch({ type: 'order/cancelled', orderId: cancelTarget.id, date: new Date().toISOString() })
    toast.success('toast.orderCancelled')
    setCancelTarget(null)
  }

  function submitReview(rating: number, text: string) {
    if (!reviewTarget) return

    dispatch({ type: 'review/added', orderId: reviewTarget.id, userId, rating, text, date: new Date().toISOString() })
    toast.success('toast.reviewAdded')
    setReviewTarget(null)
  }

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('orders.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('orders.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('orders.subtitle')}</p>
      </div>

      <div role="group" aria-label={t('orders.tabsLabel')} className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const isActive = tab.role === role
          const count = tab.role === 'buyer' ? purchases.length : sales.length

          return (
            <button
              key={tab.role}
              type="button"
              aria-pressed={isActive}
              onClick={() => changeTab(tab.role)}
              className={`${tabClass} ${isActive ? activeClass : passiveClass}`}
            >
              {t(tab.labelKey)}
              <span className={`text-xs ${isActive ? 'text-white/80' : 'text-muted'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={faBoxOpen}
          title={role === 'buyer' ? t('orders.emptyPurchases') : t('orders.emptySales')}
          text={role === 'buyer' ? t('orders.emptyPurchasesText') : undefined}
          action={
            role === 'buyer' ? (
              <Link to="/listings" className={getButtonClass()}>
                {t('orders.browse')}
              </Link>
            ) : undefined
          }
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} role={role} onCancel={setCancelTarget} onReview={setReviewTarget} />
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={cancelTarget !== null}
        title={t('orders.cancelTitle')}
        message={t('orders.cancelMessage', { title: cancelTarget?.listingTitle ?? '' })}
        confirmLabel={t('orders.cancel')}
        tone="danger"
        onConfirm={confirmCancel}
        onCancel={() => setCancelTarget(null)}
      />

      {reviewTarget && (
        <ReviewDialog order={reviewTarget} onSubmit={submitReview} onClose={() => setReviewTarget(null)} />
      )}
    </div>
  )
}

export default OrdersPage