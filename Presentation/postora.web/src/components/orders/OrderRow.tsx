import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLock, faStar } from '@fortawesome/free-solid-svg-icons'
import type { OrderRole, OrderView } from '../../types/order'
import { formatPrice } from '../../utils/formatPrice'
import { formatDate } from '../../utils/date'
import { canCancelOrder, canSeeDelivery } from '../../utils/orderRules'
import { canReviewOrder } from '../../utils/reviewRules'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from '../../constants/categoryIcons'
import OrderStatusBadge from '../common/OrderStatusBadge'
import Button from '../common/Button'
import StarRating from '../common/StarRating'
import DeliveryDetails from './DeliveryDetails'

type OrderRowProps = {
  order: OrderView
  role: OrderRole
  onCancel: (order: OrderView) => void
  onReview: (order: OrderView) => void
}

function OrderRow({ order, role, onCancel, onReview }: OrderRowProps) {
  const { t, i18n } = useTranslation()
  const categoryIcon = CATEGORY_ICONS[order.categoryIcon] ?? DEFAULT_CATEGORY_ICON
  const canCancel = role === 'buyer' && canCancelOrder(order)
  const canReview = role === 'buyer' && canReviewOrder(order, order.review)
  const showDelivery = canSeeDelivery(order, role)

  return (
    <li className="p-4 rounded-2xl bg-white border border-line flex flex-col gap-3">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex gap-4 flex-1 min-w-0">
          <div className="w-20 h-16 shrink-0 rounded-xl overflow-hidden bg-mint grid place-items-center text-xl text-primary">
            {order.listingPhoto ? (
              <img src={order.listingPhoto} alt="" className="w-full h-full object-cover" />
            ) : (
              <FontAwesomeIcon icon={categoryIcon} />
            )}
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <OrderStatusBadge status={order.status} />
              <span className="text-xs text-muted">
                {t('orders.orderNo', { id: order.id })} · {formatDate(order.createdDate, i18n.language)}
              </span>
            </div>
            <Link to={`/listings/${order.listingId}`} className="font-medium line-clamp-2 hover:underline">
              {order.listingTitle}
            </Link>
            <p className="text-sm text-muted">
              {role === 'buyer'
                ? t('orders.seller', { name: order.otherPartyName })
                : t('orders.buyer', { name: order.otherPartyName })}
            </p>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
          <p className="font-heading text-lg font-bold text-primary tabular-nums">{formatPrice(order.price)}</p>
          {canCancel && (
            <Button variant="secondary" size="sm" onClick={() => onCancel(order)}>
              {t('orders.cancel')}
            </Button>
          )}
          {canReview && (
            <Button size="sm" onClick={() => onReview(order)}>
              <FontAwesomeIcon icon={faStar} />
              {t('reviews.action')}
            </Button>
          )}
        </div>
      </div>

      {showDelivery ? (
        <DeliveryDetails delivery={order.delivery} location={order.deliveryLocation} />
      ) : (
        order.status === 'pending' && (
          <p className="flex items-center gap-2 text-xs text-muted">
            <FontAwesomeIcon icon={faLock} />
            {t('orders.deliveryHidden')}
          </p>
        )
      )}

      {order.review && (
        <div className="p-3 rounded-xl bg-page text-sm">
          <p className="flex flex-wrap items-center gap-2 font-medium">
            {t(role === 'buyer' ? 'reviews.yours' : 'reviews.buyers')}
            <StarRating value={order.review.rating} />
          </p>
          {order.review.text && <p className="mt-1 text-muted wrap-anywhere">{order.review.text}</p>}
        </div>
      )}

      {order.cancelReason && (
        <p className="p-3 rounded-xl bg-accent/10 text-sm text-accent">
          <strong>{t('orders.cancelReason')}</strong> {order.cancelReason}
        </p>
      )}
    </li>
  )
}

export default OrderRow