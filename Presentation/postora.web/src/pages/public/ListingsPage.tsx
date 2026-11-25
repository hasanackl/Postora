import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectApprovedListings } from '../../store/selectors'
import ListingCard from '../../components/listing/ListingCard'
import EmptyState from '../../components/common/EmptyState'
import { getButtonClass } from '../../constants/buttonStyles'

function ListingsPage() {
  const { t } = useTranslation()
  const { data } = useAppData()
  const listings = selectApprovedListings(data)

  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-7 pb-14 flex flex-col gap-5">
      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">
          {t('catalog.title')}
        </h1>
        <p className="mt-1 text-sm text-muted" aria-live="polite">
          {t('catalog.count', { count: listings.length })}
        </p>
      </div>

      {listings.length === 0 ? (
        <EmptyState
          icon={faMagnifyingGlass}
          title={t('catalog.empty')}
          text={t('catalog.emptyText')}
          action={
            <Link to="/" className={getButtonClass('secondary')}>
              {t('common.backHome')}
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ListingsPage