import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClockRotateLeft } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectListingsByIds } from '../../store/selectors'
import { getRecentlyViewedIds, clearRecentlyViewed } from '../../utils/recentlyViewed'
import ListingCard from '../listing/ListingCard'

function RecentlyViewedSection() {
  const { t } = useTranslation()
  const { data } = useAppData()
  const [ids, setIds] = useState(getRecentlyViewedIds)

  const listings = selectListingsByIds(data, ids).sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))

  function handleClear() {
    clearRecentlyViewed()
    setIds([])
  }

  if (listings.length === 0) {
    return null
  }

  return (
    <section className="page-container pt-7 flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2.5 font-heading text-[26px] font-bold tracking-[-0.5px]">
            <FontAwesomeIcon icon={faClockRotateLeft} className="text-primary text-xl" />
            {t('home.recent.title')}
          </h2>
          <p className="mt-1 text-sm text-muted">{t('home.recent.subtitle')}</p>
        </div>
        <button type="button" onClick={handleClear} className="shrink-0 text-sm font-semibold text-muted hover:text-danger">
          {t('home.recent.clear')}
        </button>
      </div>

      <div className="-mx-1 px-1 pb-2 flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x">
        {listings.map((listing) => (
          <div key={listing.id} className="w-[210px] sm:w-[240px] shrink-0 snap-start">
            <ListingCard listing={listing} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default RecentlyViewedSection