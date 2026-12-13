import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera, faLocationDot, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import type { ListingView } from '../../types/listing'
import { formatPrice } from '../../utils/formatPrice'
import { formatRelativeDay, getDaysAgo } from '../../utils/date'
import FavoriteButton from './FavoriteButton'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON, getCategoryColors } from '../../constants/categoryIcons'

type ListingCardProps = {
  listing: ListingView
}

function ListingCard({ listing }: ListingCardProps) {
  const { t, i18n } = useTranslation()
  const isTr = i18n.language === 'tr'
  const coverPhoto = listing.photos[0]

  const dateLabel = formatRelativeDay(listing.createdDate, t)
  const isNew = getDaysAgo(listing.createdDate) === 0
  const colors = getCategoryColors(listing.categoryIcon)

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-[18px] border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(10,51,40,0.5)] ${colors.borderClass}`}
    >
      <Link to={`/listings/${listing.id}`} className="flex flex-col flex-1">
        <div
          className={`relative aspect-[4/3] flex items-center justify-center overflow-hidden ${colors.softClass} ${colors.textClass}`}
        >
          {coverPhoto ? (
            <>
              <img
                src={coverPhoto}
                alt=""
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/45 via-transparent to-transparent" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle,rgba(255,255,255,0.9)_1.5px,transparent_1.5px)] [background-size:16px_16px]" />
              <span className="relative w-16 h-16 sm:w-20 sm:h-20 grid place-items-center rounded-full bg-white/80 shadow-sm text-3xl sm:text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <FontAwesomeIcon icon={CATEGORY_ICONS[listing.categoryIcon] ?? DEFAULT_CATEGORY_ICON} />
              </span>
            </>
          )}

          {isNew && (
            <span className="absolute left-3 top-3 px-2.5 py-1 rounded-full bg-accent text-white text-xs font-medium shadow-md">
              {t('listing.new')}
            </span>
          )}

          {listing.photos.length > 0 && (
            <span className="absolute left-3 bottom-3 px-2 py-0.5 flex items-center gap-1.5 rounded-md bg-ink/60 backdrop-blur-sm text-white text-xs">
              <FontAwesomeIcon icon={faCamera} />
              {listing.photos.length}
            </span>
          )}
        </div>

        <div className="px-3 sm:px-4 pt-3 sm:pt-3.5 pb-1.5 flex flex-col gap-1.5">
          <span
            className={`self-start px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.6px] ${colors.softClass} ${colors.textClass}`}
          >
            {isTr ? listing.categoryNameTr : listing.categoryNameEn}
          </span>
          <span className="text-sm sm:text-[15px] font-medium leading-snug line-clamp-2">{listing.title}</span>
          <span className="flex items-center gap-1.5 text-[13px] text-muted">
            <FontAwesomeIcon icon={faLocationDot} />
            <span className="truncate">
              {listing.districtName}, {listing.cityName} · {dateLabel}
            </span>
          </span>
        </div>

        <div className="mt-auto px-3 sm:px-4 pt-3 pb-3.5 flex items-center justify-between gap-2 border-t-[1.5px] border-dashed border-line">
          <span className="font-heading text-base sm:text-xl font-bold text-primary tabular-nums">
            {formatPrice(listing.price)}
          </span>
          <span className="hidden sm:grid w-8 h-8 shrink-0 place-items-center rounded-full bg-page text-primary text-sm transition group-hover:bg-primary group-hover:text-white">
            <FontAwesomeIcon icon={faArrowRight} />
          </span>
        </div>
      </Link>

      <div className="absolute right-3 top-3">
        <FavoriteButton listingId={listing.id} />
      </div>
    </div>
  )
}

export default ListingCard