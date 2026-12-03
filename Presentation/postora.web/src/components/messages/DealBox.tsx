import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHandshake } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { getOrderPrice } from '../../store/conversations'
import { selectListingDetail } from '../../store/selectors'
import { formatPrice } from '../../utils/formatPrice'
import ContactSellerButton from '../listing/ContactSellerButton'
import OrderButton from '../listing/OrderButton'

type DealBoxProps = {
  listingId: number
  userId: number
}

function DealBox({ listingId, userId }: DealBoxProps) {
  const { t } = useTranslation()
  const { data } = useAppData()
  const listing = selectListingDetail(data, listingId, userId)

  if (!listing) {
    return null
  }

  const price = getOrderPrice(data, listing, userId)

  if (price === listing.price) {
    return null
  }

  return (
    <div className="p-4 flex flex-col gap-3 rounded-2xl bg-mint text-primary-dark">
      <p className="font-medium">
        <FontAwesomeIcon icon={faHandshake} className="mr-2" />
        {t('messages.agreedPrice', { price: formatPrice(price) })}
      </p>
      {listing.allowsOrder ? (
        <OrderButton listing={listing} />
      ) : (
        <ContactSellerButton ownerId={listing.ownerId} phone={listing.sellerPhone} />
      )}
    </div>
  )
}

export default DealBox