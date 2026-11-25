import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectApprovedListings } from '../../store/selectors'
import ListingCard from '../listing/ListingCard'

const LATEST_COUNT = 8

function LatestListingsSection() {
  const { t } = useTranslation()
  const { data } = useAppData()
  const listings = selectApprovedListings(data).slice(0, LATEST_COUNT)

  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-7 pb-14 flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-[26px] font-bold tracking-[-0.5px]">
            {t('home.listings.title')}
          </h2>
          <p className="mt-1 text-sm text-muted">{t('home.listings.subtitle')}</p>
        </div>
        <Link
          to="/listings"
          className="shrink-0 flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          {t('home.listings.seeAll')}
          <FontAwesomeIcon icon={faArrowRight} />
        </Link>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  )
}

export default LatestListingsSection