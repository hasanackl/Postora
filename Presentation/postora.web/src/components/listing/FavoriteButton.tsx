import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-regular-svg-icons'
import { faHeart as faHeartSolid } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useFavorites } from '../../hooks/useFavorites'
import { useCan } from '../../hooks/useCan'
import { useToast } from '../../hooks/useToast'

type FavoriteButtonProps = {
  listingId: number
  variant?: 'icon' | 'full'
}

function FavoriteButton({ listingId, variant = 'icon' }: FavoriteButtonProps) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { isFavorite, toggleFavorite } = useFavorites()
  const navigate = useNavigate()
  const location = useLocation()
  const can = useCan()
  const toast = useToast()

  if (user && !can('favorite:manage')) {
    return null
  }

  const active = isFavorite(listingId)
  const label = active ? t('favorites.remove') : t('favorites.add')
  const icon = active ? faHeartSolid : faHeart
  const iconAnimation = active ? 'animate-heart-pop' : ''

  function handleClick() {
    if (!user) {
      navigate('/login', { state: { from: location.pathname + location.search } })
      return
    }

    toggleFavorite(listingId)
    toast.success(active ? 'toast.favoriteRemoved' : 'toast.favoriteAdded')
  }

  if (variant === 'full') {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="h-12 flex items-center justify-center gap-2 rounded-xl border border-primary text-primary font-medium transition hover:bg-mint active:scale-[0.97]"
      >
        <FontAwesomeIcon key={String(active)} icon={icon} className={iconAnimation} />
        {label}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`w-9 h-9 pointer-coarse:w-11 pointer-coarse:h-11 grid place-items-center rounded-full bg-white/90 shadow-sm transition hover:scale-110 active:scale-95 ${active ? 'text-accent' : 'text-primary-dark'}`}
    >
      <FontAwesomeIcon key={String(active)} icon={icon} className={iconAnimation} />
    </button>
  )
}

export default FavoriteButton