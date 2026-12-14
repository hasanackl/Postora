import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCity, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectTopCities } from '../../store/selectors'

const CITY_COUNT = 6

const TILE_COLORS = [
  'from-primary to-[#17795c]',
  'from-accent to-orange-400',
  'from-sky-700 to-sky-500',
  'from-violet-700 to-violet-500',
  'from-rose-600 to-rose-400',
  'from-amber-600 to-amber-400',
]

function CitiesSection() {
  const { t } = useTranslation()
  const { data } = useAppData()
  const cities = selectTopCities(data, CITY_COUNT)

  if (cities.length === 0) {
    return null
  }

  return (
    <section className="page-container pt-7 flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('home.cities.title')}</h2>
        <p className="mt-1 text-sm text-muted">{t('home.cities.subtitle')}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {cities.map((city, index) => (
          <Link
            key={city.id}
            to={`/listings?city=${city.id}`}
            className={`group relative isolate overflow-hidden h-32 p-4 flex flex-col justify-end rounded-2xl bg-linear-to-br text-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${TILE_COLORS[index % TILE_COLORS.length]}`}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(circle,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:16px_16px]"
            />
            <FontAwesomeIcon
              icon={faCity}
              aria-hidden="true"
              className="absolute -right-3 -top-2 -z-10 text-7xl opacity-20 transition-transform group-hover:scale-110"
            />
            <span className="font-heading text-xl font-bold">{city.name}</span>
            <span className="flex items-center gap-1.5 text-sm opacity-90">
              {t('home.cities.count', { count: city.count })}
              <FontAwesomeIcon icon={faArrowRight} className="text-xs transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default CitiesSection