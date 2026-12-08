import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass, faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectListingDetail, selectSimilarListings } from '../../store/selectors'
import { formatPrice } from '../../utils/formatPrice'
import { formatDate } from '../../utils/date'
import { getInitials } from '../../utils/getInitials'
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

const SIMILAR_COUNT = 4

const boxClass = 'p-[22px] rounded-[18px] border border-line bg-white'
const rowClass = 'flex justify-between gap-3 py-2.5 border-b border-line last:border-b-0 text-sm'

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

      <nav aria-label={t('listingDetail.breadcrumb')} className="flex flex-wrap gap-2 text-sm text-muted">
        <Link to="/" className="text-primary hover:underline">{t('listingDetail.home')}</Link>
        <span aria-hidden="true">/</span>
        <Link to="/listings" className="text-primary hover:underline">{t('listingDetail.listings')}</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/listings?category=${listing.categorySlug}`} className="text-primary hover:underline">
          {categoryName}
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/listings?category=${listing.categorySlug}&sub=${listing.subcategorySlug}`}
          className="text-primary hover:underline"
        >
          {subcategoryName}
        </Link>
        <span className="text-ink" aria-current="page">{listing.title}</span>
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

            {agreedPrice < listing.price && (
              <p className="font-medium text-primary">{t('messages.agreedPrice', { price: formatPrice(agreedPrice) })}</p>
            )}

            <p className="font-heading text-4xl font-bold text-primary tabular-nums">
              {formatPrice(listing.price)}
            </p>

            <dl>
              <div className={rowClass}>
                <dt className="text-muted">{t('listingDetail.listingNo')}</dt>
                <dd className="tabular-nums">{listing.id}</dd>
              </div>
              <div className={rowClass}>
                <dt className="text-muted">{t('listingDetail.date')}</dt>
                <dd>{formatDate(listing.createdDate, i18n.language)}</dd>
              </div>
              <div className={rowClass}>
                <dt className="text-muted">{t('listingDetail.category')}</dt>
                <dd>{categoryName} › {subcategoryName}</dd>
              </div>
              <div className={rowClass}>
                <dt className="text-muted">{t('listingDetail.location')}</dt>
                <dd>{listing.districtName}, {listing.cityName}</dd>
              </div>
            </dl>

            {listing.allowsOrder ? (
              <OrderButton listing={listing} />
            ) : (
              <ContactSellerButton ownerId={listing.ownerId} phone={listing.sellerPhone} />
            )}
            <MessageSellerButton listing={listing} />
            <FavoriteButton listingId={listing.id} variant="full" />
          </div>

          <div className={`${boxClass} flex items-center gap-3.5`}>
            <span className="w-[52px] h-[52px] shrink-0 flex items-center justify-center rounded-full bg-primary text-sand font-heading text-xl font-bold">
              {getInitials(listing.sellerName)}
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-medium">{listing.sellerName}</p>
              <p className="text-[13px] text-muted">
                {t('listingDetail.memberSince', {
                  year: listing.sellerMemberSince,
                  count: listing.sellerListingCount,
                })}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 px-[18px] py-4 rounded-[18px] bg-mint text-primary-dark text-sm leading-normal">
            <FontAwesomeIcon icon={faShieldHalved} className="mt-0.5 text-lg" />
            <p>{t('listingDetail.safety')}</p>
          </div>
        </aside>

        <div className={boxClass}>
          <h2 className="font-heading text-[22px] font-bold">{t('listingDetail.description')}</h2>
          <p className="mt-2.5 max-w-[68ch] leading-[1.7]">{listing.description}</p>
        </div>
      </div>

      <SimilarListingsSection listings={similarListings} categorySlug={listing.categorySlug} />
    </div>
  )
}

export default ListingDetailPage