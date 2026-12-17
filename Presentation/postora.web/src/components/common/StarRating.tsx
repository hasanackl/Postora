import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { MAX_RATING, formatRating } from '../../utils/reviewRules'

type StarRatingProps = {
  value: number
}

function StarRating({ value }: StarRatingProps) {
  const { t, i18n } = useTranslation()

  return (
    <span
      role="img"
      aria-label={t('reviews.stars', { value: formatRating(value, i18n.language) })}
      className="inline-flex gap-0.5 text-sm"
    >
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <FontAwesomeIcon
          key={index}
          icon={faStar}
          className={index < Math.round(value) ? 'text-amber-500' : 'text-line'}
        />
      ))}
    </span>
  )
}

export default StarRating
