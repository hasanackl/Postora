import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera, faCheck, faEye, faUser } from '@fortawesome/free-solid-svg-icons'
import type { ModerationListing } from '../../types/listing'
import { formatPrice } from '../../utils/formatPrice'
import { formatRelativeDay } from '../../utils/date'
import { canApproveListing, canRejectListing } from '../../utils/listingStatus'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON, getCategoryColors } from '../../constants/categoryIcons'
import { getButtonClass } from '../../constants/buttonStyles'
import StatusBadge from '../common/StatusBadge'
import Button from '../common/Button'
import RejectReasonNotice from '../my-listings/RejectReasonNotice'

type ModerationCardProps = {
  listing: ModerationListing
  onApprove: (listing: ModerationListing) => void
  onReject: (listing: ModerationListing) => void
}

function ModerationCard({ listing, onApprove, onReject }: ModerationCardProps) {
  const { t, i18n } = useTranslation()
  const isTr = i18n.language === 'tr'
  const colors = getCategoryColors(listing.categoryIcon)
  const photo = listing.photos[0]

  return (
    <li className="p-4 sm:p-5 rounded-2xl bg-white border border-line flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div
          className={`relative sm:w-48 h-36 shrink-0 rounded-xl overflow-hidden grid place-items-center text-3xl ${colors.softClass} ${colors.textClass}`}
        >
          {photo ? (
            <img src={photo} alt="" className="w-full h-full object-cover" />
          ) : (
            <FontAwesomeIcon icon={CATEGORY_ICONS[listing.categoryIcon] ?? DEFAULT_CATEGORY_ICON} />
          )}
          {listing.photos.length > 0 && (
            <span className="absolute left-2 bottom-2 px-2 py-0.5 flex items-center gap-1.5 rounded-md bg-ink/70 text-white text-xs">
              <FontAwesomeIcon icon={faCamera} />
              {listing.photos.length}
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={listing.status} />
            <span className="text-xs text-muted">
              #{listing.id} · {formatRelativeDay(listing.updatedDate, t)}
            </span>
          </div>
          <h2 className="font-heading text-lg font-bold leading-snug">{listing.title}</h2>
          <p className="font-heading text-xl font-bold text-primary tabular-nums">{formatPrice(listing.price)}</p>
          <p className="text-sm text-muted">
            {isTr ? listing.categoryNameTr : listing.categoryNameEn} ›{' '}
            {isTr ? listing.subcategoryNameTr : listing.subcategoryNameEn} · {listing.districtName}, {listing.cityName}
          </p>
          <p className="flex items-center gap-2 text-sm">
            <FontAwesomeIcon icon={faUser} className="text-muted" />
            {t('adminListings.owner', { name: listing.ownerName })}
          </p>
        </div>
      </div>

      <details>
        <summary className="cursor-pointer text-sm font-semibold text-primary">
          {t('adminListings.showDescription')}
        </summary>
        <p className="mt-2 text-sm leading-relaxed whitespace-pre-line">{listing.description}</p>
      </details>

      {listing.status === 'rejected' && listing.rejectReason && (
        <RejectReasonNotice reason={listing.rejectReason} />
      )}

      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-line">
        {listing.status === 'approved' && (
          <Link to={`/listings/${listing.id}`} className={getButtonClass('ghost', 'sm')}>
            <FontAwesomeIcon icon={faEye} />
            {t('adminListings.view')}
          </Link>
        )}

        <div className="ml-auto flex flex-wrap gap-2">
          {canRejectListing(listing) && (
            <Button variant="secondary" size="sm" onClick={() => onReject(listing)}>
              {listing.status === 'approved' ? t('adminListings.unpublish') : t('adminListings.reject')}
            </Button>
          )}
          {canApproveListing(listing) && (
            <Button size="sm" onClick={() => onApprove(listing)}>
              <FontAwesomeIcon icon={faCheck} />
              {t('adminListings.approve')}
            </Button>
          )}
        </div>
      </div>
    </li>
  )
}

export default ModerationCard
