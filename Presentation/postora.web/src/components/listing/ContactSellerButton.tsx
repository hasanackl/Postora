import type { MouseEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { formatPhone } from '../../utils/formatPhone'
import { getButtonClass } from '../../constants/buttonStyles'
import Button from '../common/Button'
import { useToast } from '../../hooks/useToast'

type ContactSellerButtonProps = {
  ownerId: number
  phone: string
}

function ContactSellerButton({ ownerId, phone }: ContactSellerButtonProps) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()

  if (user && user.id === ownerId) {
    return <p className="text-sm text-muted text-center">{t('listingDetail.yourListing')}</p>
  }

  if (!user) {
    return (
      <div className="flex flex-col gap-1.5">
        <Button
          variant="accent"
          size="lg"
          fullWidth
          onClick={() => navigate('/login', { state: { from: location.pathname + location.search } })}
        >
          <FontAwesomeIcon icon={faPhone} />
          {t('listingDetail.callSeller')}
        </Button>
        <p className="text-xs text-muted text-center">{t('listingDetail.loginToSeePhone')}</p>
      </div>
    )
  }

  function handlePhoneClick(e: MouseEvent<HTMLAnchorElement>) {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
    if (isTouchDevice) {
      return
    }

    e.preventDefault()
    navigator.clipboard
      .writeText(phone)
      .then(() => toast.success('toast.phoneCopied'))
      .catch(() => {
        window.location.href = `tel:${phone}`
      })
  }

  return (
    <a href={`tel:${phone}`} onClick={handlePhoneClick} className={`${getButtonClass('accent', 'lg', true)} shadow-md`}>
      <FontAwesomeIcon icon={faPhone} />
      {formatPhone(phone)}
    </a>
  )
}

export default ContactSellerButton