import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faComments } from '@fortawesome/free-regular-svg-icons'
import { faTag } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useCan } from '../../hooks/useCan'
import type { Listing } from '../../types/listing'
import { getButtonClass } from '../../constants/buttonStyles'

type MessageSellerButtonProps = {
  listing: Listing
}

function MessageSellerButton({ listing }: MessageSellerButtonProps) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const can = useCan()
  const location = useLocation()

  if (listing.status !== 'approved' || listing.ownerId === user?.id) {
    return null
  }

  if (user && !can('userPanel:access')) {
    return null
  }

  const link = user ? `/messages/${listing.id}/${user.id}` : '/login'
  const loginState = { from: location.pathname }

  return (
    <>
      <Link
        to={link}
        state={user ? { openOffer: true } : loginState}
        className={getButtonClass('secondary', 'lg', true)}
      >
        <FontAwesomeIcon icon={faTag} />
        {t('messages.makeOffer')}
      </Link>
      <Link to={link} state={user ? undefined : loginState} className={getButtonClass('secondary', 'lg', true)}>
        <FontAwesomeIcon icon={faComments} />
        {t('listingDetail.messageSeller')}
      </Link>
    </>
  )
}

export default MessageSellerButton