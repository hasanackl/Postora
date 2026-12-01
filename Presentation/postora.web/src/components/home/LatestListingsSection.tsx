import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectApprovedListings } from '../../store/selectors'
import ListingCard from '../listing/ListingCard'
import Reveal from '../common/Reveal'

const LATEST_COUNT = 8

function LatestListingsSection() {
  const { t } = useTranslation()
  const { data } = useAppData()
  const listings = selectApprovedListings(data).slice(0, LATEST_COUNT)

  return (
    <section className="page-container pt-7 pb-14 flex flex-col gap-4">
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
        {listings.map((listing, index) => (
          <Reveal key={listing.id} delay={index * 60}>
            <ListingCard listing={listing} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default LatestListingsSection