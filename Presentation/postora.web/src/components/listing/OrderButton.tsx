import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faClock } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useCan } from '../../hooks/useCan'
import { useToast } from '../../hooks/useToast'
import { selectPendingOrder } from '../../store/selectors'
import type { ListingView } from '../../types/listing'
import Button from '../common/Button'
import type { OrderFormValues } from '../../schemas/orderSchemas'
import { getOrderFormDefaults, toOrderDelivery } from '../../utils/orderForm'
import OrderDialog from '../orders/OrderDialog'
import { getOrderPrice } from '../../store/conversations'

type OrderButtonProps = {
  listing: ListingView
}

function OrderButton({ listing }: OrderButtonProps) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const can = useCan()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  if (listing.status !== 'approved') {
    return null
  }

  if (user && !can('order:create')) {
    return null
  }

  if (user && listing.ownerId === user.id) {
    return (
      <div className="flex flex-col gap-1.5">
        <Button variant="accent" size="lg" fullWidth disabled>
          <FontAwesomeIcon icon={faCartShopping} />
          {t('listingDetail.order')}
        </Button>
        <p className="text-xs text-muted text-center">{t('listingDetail.ownListing')}</p>
      </div>
    )
  }

  const pendingOrder = user ? selectPendingOrder(data, listing.id, user.id) : undefined

  if (pendingOrder) {
    return (
      <div className="flex items-start gap-3 p-3.5 rounded-xl bg-sand text-sm">
        <FontAwesomeIcon icon={faClock} className="mt-0.5" />
        <div>
          <p className="font-medium">{t('listingDetail.pendingOrder')}</p>
          <Link to="/orders" className="text-primary font-semibold hover:underline">
            {t('listingDetail.viewOrders')}
          </Link>
        </div>
      </div>
    )
  }

  function handleClick() {
    if (!user) {
      navigate('/login', { state: { from: location.pathname + location.search } })
      return
    }

    setIsConfirmOpen(true)
  }

  function placeOrder(values: OrderFormValues) {
    if (!user) return

    dispatch({
      type: 'order/placed',
      listingId: listing.id,
      buyerId: user.id,
      delivery: toOrderDelivery(values),
      date: new Date().toISOString(),
    })
    toast.success('toast.orderPlaced')
    setIsConfirmOpen(false)
  }

  return (
    <>
      <Button variant="accent" size="lg" fullWidth onClick={handleClick}>
        <FontAwesomeIcon icon={faCartShopping} />
        {t('listingDetail.order')}
      </Button>

      {user && (
        <OrderDialog
          open={isConfirmOpen}
          listing={listing}
          price={getOrderPrice(data, listing, user.id)}
          defaultValues={getOrderFormDefaults(user)}
          onSubmit={placeOrder}
          onClose={() => setIsConfirmOpen(false)}
        />
      )}
    </>
  )
}

export default OrderButton