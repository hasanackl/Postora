import { useMemo, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faMagnifyingGlass,
  faShieldHalved,
  faHouse,
  faChevronRight,
  faHashtag,
  faCalendarDays,
  faLayerGroup,
  faLocationDot,
  faAlignLeft,
  faStar,
} from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { useAppData } from '../../hooks/useAppData'
import { selectListingDetail, selectSimilarListings } from '../../store/selectors'
import { formatPrice } from '../../utils/formatPrice'
import { formatDate } from '../../utils/date'
import { getInitials } from '../../utils/getInitials'
import { formatRating } from '../../utils/reviewRules'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from '../../constants/categoryIcons'
import { getButtonClass } from '../../constants/buttonStyles'
import FavoriteButton from '../../components/listing/FavoriteButton'
import ListingGallery from '../../components/listing/ListingGallery'
import SimilarListingsSection from '../../components/listing/SimilarListingsSection'
import Badge from '../../components/common/Badge'
import EmptyState from '../../components/common/EmptyState'
import { useAuth } from '../../hooks/useAuth'
import StatusBadge from '../../components/common/StatusBadge'
import OrderButton from '../../components/listing/OrderButton'
import ContactSellerButton from '../../components/listing/ContactSellerButton'
import MessageSellerButton from '../../components/listing/MessageSellerButton'
import { getOrderPrice } from '../../store/conversations'
import { addRecentlyViewed } from '../../utils/recentlyViewed'

const SIMILAR_COUNT = 4

const boxClass = 'p-[22px] rounded-[18px] border border-line bg-white shadow-sm'
const crumbClass = 'text-primary hover:underline'

type InfoTileProps = {
  icon: IconDefinition
  label: string
  value: string
}

function InfoTile({ icon, label, value }: InfoTileProps) {
  return (
    <div className="p-3 flex items-start gap-2.5 rounded-xl bg-page">
      <span className="w-8 h-8 shrink-0 grid place-items-center rounded-lg bg-white text-primary text-sm">
        <FontAwesomeIcon icon={icon} />
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-muted">{label}</dt>
        <dd className="text-sm font-medium">{value}</dd>
      </div>
    </div>
  )
}

function ListingDetailPage() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const { data } = useAppData()
  const listingId = Number(id)
  const { user } = useAuth()
  const viewerId = user?.id ?? null

  const listing = useMemo(
    () => selectListingDetail(data, listingId, viewerId),
    [data, listingId, viewerId],
  )
  const similarListings = useMemo(
    () => (listing ? selectSimilarListings(data, listing, SIMILAR_COUNT) : []),
    [data, listing],
  )

  const hasListing = listing !== null

  useEffect(() => {
    if (hasListing) addRecentlyViewed(listingId)
  }, [hasListing, listingId])

  if (!listing) {
    return (
      <div className="page-container py-12">
        <title>{`${t('listingDetail.notFoundTitle')} | Postora`}</title>
        <EmptyState
          icon={faMagnifyingGlass}
          title={t('listingDetail.notFoundTitle')}
          text={t('listingDetail.notFoundText')}
          action={
            <Link to="/listings" className={getButtonClass()}>
              {t('listingDetail.browse')}
            </Link>
          }
        />
      </div>
    )
  }

  const agreedPrice = user ? getOrderPrice(data, listing, user.id) : listing.price
  const isTr = i18n.language === 'tr'
  const categoryName = isTr ? listing.categoryNameTr : listing.categoryNameEn
  const subcategoryName = isTr ? listing.subcategoryNameTr : listing.subcategoryNameEn 
  const categoryIcon = CATEGORY_ICONS[listing.categoryIcon] ?? DEFAULT_CATEGORY_ICON

  return (
    <div className="page-container pt-5 pb-14 flex flex-col gap-5">
      <title>{`${listing.title} | Postora`}</title>

      <nav
        aria-label={t('listingDetail.breadcrumb')}
        className="self-start max-w-full px-4 py-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-line bg-white text-sm text-muted"
      >
        <Link to="/" className={`${crumbClass} flex items-center gap-1.5`}>
          <FontAwesomeIcon icon={faHouse} className="text-xs" />
          {t('listingDetail.home')}
        </Link>
        <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" className="text-[10px]" />
        <Link to="/listings" className={crumbClass}>{t('listingDetail.listings')}</Link>
        <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" className="text-[10px]" />
        <Link to={`/listings?category=${listing.categorySlug}`} className={crumbClass}>
          {categoryName}
        </Link>
        <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" className="text-[10px]" />
        <Link to={`/listings?category=${listing.categorySlug}&sub=${listing.subcategorySlug}`} className={crumbClass}>
          {subcategoryName}
        </Link>
        <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" className="text-[10px]" />
        <span className="max-w-[240px] truncate text-ink" aria-current="page">{listing.title}</span>
      </nav>

      {listing.status !== 'approved' && (
        <p className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-sand text-sm">
          <StatusBadge status={listing.status} />
          {listing.status === 'sold' ? t('listingDetail.soldNotice') : t('listingDetail.previewNotice')}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_360px] md:grid-rows-[auto_1fr] items-start gap-5">
        <ListingGallery
          key={listing.id}
          photos={listing.photos}
          title={listing.title}
          placeholderIcon={categoryIcon}
        />

        <aside className="md:row-span-2 flex flex-col gap-4">
          <div className={`${boxClass} flex flex-col gap-3.5`}>
            <div className="flex flex-wrap gap-2">
              {listing.status === 'approved' && <Badge tone="mint">{t('listingDetail.published')}</Badge>}
              <Badge tone="sand">{t('listingDetail.fromOwner')}</Badge>
            </div>

            <h1 className="font-heading text-[28px] font-bold leading-[1.15] tracking-[-0.5px] text-balance">
              {listing.title}
            </h1>

            <div className="px-4 py-3.5 rounded-2xl bg-mint">
              <p className="font-heading text-4xl font-bold text-primary tabular-nums">
                {formatPrice(listing.price)}
              </p>
              {agreedPrice < listing.price && (
                <p className="mt-1 text-sm font-medium text-primary-dark">
                  {t('messages.agreedPrice', { price: formatPrice(agreedPrice) })}
                </p>
              )}
            </div>

            <dl className="grid grid-cols-2 gap-2">
              <InfoTile icon={faHashtag} label={t('listingDetail.listingNo')} value={String(listing.id)} />
              <InfoTile icon={faCalendarDays} label={t('listingDetail.date')} value={formatDate(listing.createdDate, i18n.language)} />
              <InfoTile icon={faLayerGroup} label={t('listingDetail.category')} value={subcategoryName} />
              <InfoTile icon={faLocationDot} label={t('listingDetail.location')} value={`${listing.districtName}, ${listing.cityName}`} />
            </dl>

            {listing.allowsOrder ? (
              <OrderButton listing={listing} />
            ) : (
              <ContactSellerButton ownerId={listing.ownerId} phone={listing.sellerPhone} />
            )}
            <MessageSellerButton listing={listing} />
            <FavoriteButton listingId={listing.id} variant="full" />
          </div>

          <Link
            to={`/sellers/${listing.ownerId}`}
            className={`${boxClass} group flex items-center gap-3.5 transition hover:border-sage hover:shadow-md`}
          >
            <span className="w-[52px] h-[52px] shrink-0 flex items-center justify-center rounded-full bg-primary text-sand font-heading text-xl font-bold ring-4 ring-mint">
              {getInitials(listing.sellerName)}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.8px] text-muted">{t('listingDetail.seller')}</p>
              <p className="font-heading text-lg font-bold">{listing.sellerName}</p>
              {listing.sellerReviews.average !== null && (
                <p className="flex items-center gap-1.5 text-[13px] text-muted">
                  <FontAwesomeIcon icon={faStar} className="text-amber-500" />
                  <strong className="text-ink">{formatRating(listing.sellerReviews.average, i18n.language)}</strong>
                  {t('reviews.count', { count: listing.sellerReviews.count })}
                </p>
              )}
              <p className="text-[13px] text-muted">
                {t('listingDetail.memberSince', {
                  year: listing.sellerMemberSince,
                  count: listing.sellerListingCount,
                })}
              </p>
            </div>
            <FontAwesomeIcon
              icon={faChevronRight}
              className="text-sm text-muted transition group-hover:translate-x-1 group-hover:text-primary"
            />
          </Link>

          <div className="flex items-start gap-3 px-[18px] py-4 rounded-[18px] bg-mint text-primary-dark text-sm leading-normal">
            <span className="w-9 h-9 shrink-0 grid place-items-center rounded-full bg-white text-primary">
              <FontAwesomeIcon icon={faShieldHalved} />
            </span>
            <p className="self-center">{t('listingDetail.safety')}</p>
          </div>
        </aside>

        <div className={boxClass}>
          <h2 className="flex items-center gap-2.5 font-heading text-[22px] font-bold">
            <span className="w-9 h-9 grid place-items-center rounded-lg bg-mint text-primary text-base">
              <FontAwesomeIcon icon={faAlignLeft} />
            </span>
            {t('listingDetail.description')}
          </h2>
          <p className="mt-3.5 max-w-[68ch] leading-[1.7] text-ink/90">{listing.description}</p>
        </div>
      </div>

      <SimilarListingsSection listings={similarListings} categorySlug={listing.categorySlug} />
    </div>
  )
}

export default ListingDetailPage