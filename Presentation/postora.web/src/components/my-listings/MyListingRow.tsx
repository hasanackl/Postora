import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBoxArchive,
  faCircleExclamation,
  faEye,
  faPenToSquare,
  faTrashCan,
} from '@fortawesome/free-solid-svg-icons'
import type { ListingView } from '../../types/listing'
import { formatPrice } from '../../utils/formatPrice'
import { formatDate } from '../../utils/date'
import { canArchiveListing, canDeleteListing, canEditListing } from '../../utils/listingStatus'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from '../../constants/categoryIcons'
import { getButtonClass } from '../../constants/buttonStyles'
import StatusBadge from '../common/StatusBadge'
import Button from '../common/Button'

type MyListingRowProps = {
  listing: ListingView
  onArchive: (listing: ListingView) => void
  onDelete: (listing: ListingView) => void
}

function MyListingRow({ listing, onArchive, onDelete }: MyListingRowProps) {
  const { t, i18n } = useTranslation()
  const photo = listing.photos[0]
  const categoryIcon = CATEGORY_ICONS[listing.categoryIcon] ?? DEFAULT_CATEGORY_ICON

  return (
    <li className="p-4 rounded-2xl bg-white border border-line flex flex-col gap-3">
      <div className="flex gap-4">
        <div className="w-24 h-20 sm:w-32 sm:h-24 shrink-0 rounded-xl overflow-hidden bg-mint grid place-items-center text-2xl text-primary">
          {photo ? (
            <img src={photo} alt="" className="w-full h-full object-cover" />
          ) : (
            <FontAwesomeIcon icon={categoryIcon} />
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={listing.status} />
            <span className="text-xs text-muted">
              {t('myListings.updated', { date: formatDate(listing.updatedDate, i18n.language) })}
            </span>
          </div>
          <h2 className="font-medium leading-snug truncate">{listing.title}</h2>
          <p className="text-sm text-muted">
            {listing.districtName}, {listing.cityName}
          </p>
          <p className="font-heading text-lg font-bold text-primary">{formatPrice(listing.price)}</p>
        </div>
      </div>

      {listing.status === 'rejected' && listing.rejectReason && (
        <p className="flex items-start gap-2 p-3 rounded-xl bg-accent/10 text-sm text-accent">
          <FontAwesomeIcon icon={faCircleExclamation} className="mt-0.5" />
          <span>
            <strong>{t('myListings.rejectReason')}</strong> {listing.rejectReason}
          </span>
        </p>
      )}

      <div className="flex flex-wrap gap-2 pt-3 border-t border-line">
        {listing.status !== 'archived' && (
          <Link to={`/listings/${listing.id}`} className={getButtonClass('ghost', 'sm')}>
            <FontAwesomeIcon icon={faEye} />
            {t('myListings.view')}
          </Link>
        )}
        {canEditListing(listing) && (
          <Link to={`/my-listings/${listing.id}/edit`} className={getButtonClass('secondary', 'sm')}>
            <FontAwesomeIcon icon={faPenToSquare} />
            {t('myListings.edit')}
          </Link>
        )}
        {canArchiveListing(listing) && (
          <Button variant="secondary" size="sm" onClick={() => onArchive(listing)}>
            <FontAwesomeIcon icon={faBoxArchive} />
            {t('myListings.archive')}
          </Button>
        )}
        {canDeleteListing(listing) && (
          <Button variant="danger" size="sm" onClick={() => onDelete(listing)} className="ml-auto">
            <FontAwesomeIcon icon={faTrashCan} />
            {t('myListings.delete')}
          </Button>
        )}
      </div>
    </li>
  )
}

export default MyListingRow