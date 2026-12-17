import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faStore, faUserSlash } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { useAuth } from '../../hooks/useAuth'
import { selectSellerProfile } from '../../store/sellerSelectors'
import { getButtonClass } from '../../constants/buttonStyles'
import SellerHeader from '../../components/seller/SellerHeader'
import ReviewsSection from '../../components/seller/ReviewsSection'
import ListingCard from '../../components/listing/ListingCard'
import EmptyState from '../../components/common/EmptyState'

const chipClass = 'h-9 pointer-coarse:h-11 px-4 shrink-0 rounded-full text-sm font-medium transition'
const activeClass = 'bg-primary text-white'
const passiveClass = 'bg-white border border-line text-primary-dark hover:bg-mint'

function SellerPage() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const { data } = useAppData()
  const { user } = useAuth()
  const [categoryId, setCategoryId] = useState<number | null>(null)

  const seller = selectSellerProfile(data, Number(id))

  if (!seller) {
    return (
      <div className="page-container py-12">
        <title>{`${t('seller.notFoundTitle')} | Postora`}</title>
        <EmptyState
          icon={faUserSlash}
          title={t('seller.notFoundTitle')}
          text={t('seller.notFoundText')}
          action={
            <Link to="/listings" className={getButtonClass()}>
              {t('listingDetail.browse')}
            </Link>
          }
        />
      </div>
    )
  }

  const isTr = i18n.language === 'tr'
  const categories = data.categories.filter((category) =>
    seller.listings.some((listing) => listing.categoryId === category.id),
  )
  const visibleListings = seller.listings.filter(
    (listing) => categoryId === null || listing.categoryId === categoryId,
  )

  return (
    <div className="page-container pt-5 pb-14 flex flex-col gap-6">
      <title>{`${seller.fullName} | Postora`}</title>

      <SellerHeader seller={seller} isOwn={user?.id === seller.id} />

      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('seller.listingsTitle')}</h2>

        {categories.length > 1 && (
          <div role="group" aria-label={t('seller.filterLabel')} className="flex gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              aria-pressed={categoryId === null}
              onClick={() => setCategoryId(null)}
              className={`${chipClass} ${categoryId === null ? activeClass : passiveClass}`}
            >
              {t('seller.all')}
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={categoryId === category.id}
                onClick={() => setCategoryId(category.id)}
                className={`${chipClass} ${categoryId === category.id ? activeClass : passiveClass}`}
              >
                {isTr ? category.nameTr : category.nameEn}
              </button>
            ))}
          </div>
        )}

        {seller.listings.length === 0 ? (
          <EmptyState icon={faStore} title={t('seller.emptyTitle')} text={t('seller.emptyText')} />
        ) : (
          <div className="listing-grid">
            {visibleListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </section>

      <ReviewsSection reviews={seller.reviews} summary={seller.reviewSummary} />
    </div>
  )
}

export default SellerPage
