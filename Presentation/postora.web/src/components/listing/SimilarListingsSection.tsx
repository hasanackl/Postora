import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import type { ListingView } from '../../types/listing'
import ListingCard from './ListingCard'

type SimilarListingsSectionProps = {
  listings: ListingView[]
  categorySlug: string
}

function SimilarListingsSection({ listings, categorySlug }: SimilarListingsSectionProps) {
  const { t } = useTranslation()

  if (listings.length === 0) {
    return null
  }

  return (
    <section className="flex flex-col gap-4 pt-4">
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-heading text-[22px] font-bold tracking-[-0.5px]">{t('similar.title')}</h2>
        <Link
          to={`/listings?category=${categorySlug}`}
          className="shrink-0 flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          {t('similar.seeAll')}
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

export default SimilarListingsSection