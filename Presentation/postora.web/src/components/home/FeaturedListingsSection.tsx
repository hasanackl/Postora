import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectFeaturedListings } from '../../store/selectors'
import ListingCard from '../listing/ListingCard'
import Reveal from '../common/Reveal'

const FEATURED_COUNT = 4

function FeaturedListingsSection() {
  const { t } = useTranslation()
  const { data } = useAppData()
  const listings = selectFeaturedListings(data, FEATURED_COUNT)

  if (listings.length === 0) {
    return null
  }

  return (
    <section className="page-container pt-7 flex flex-col gap-4">
      <div>
        <h2 className="flex items-center gap-2.5 font-heading text-[26px] font-bold tracking-[-0.5px]">
          <FontAwesomeIcon icon={faStar} className="text-accent text-xl" />
          {t('home.featured.title')}
        </h2>
        <p className="mt-1 text-sm text-muted">{t('home.featured.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {listings.map((listing, index) => (
          <Reveal key={listing.id} delay={index * 60}>
            <ListingCard listing={listing} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default FeaturedListingsSection
