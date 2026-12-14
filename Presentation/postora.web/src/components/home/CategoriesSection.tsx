import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useAppData } from '../../hooks/useAppData'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON, getCategoryColors } from '../../constants/categoryIcons'
import { selectApprovedListings } from '../../store/selectors'

function CategoriesSection() {
  const { t, i18n } = useTranslation()
  const { data } = useAppData()
  const categories = data.categories
  const listings = selectApprovedListings(data)
  const isTr = i18n.language === 'tr'

  return (
    <section className="page-container pt-8 pb-2 flex flex-col gap-4">
      <h2 className="font-heading text-[26px] font-bold tracking-[-0.5px]">
        {t('home.categories.title')}
      </h2>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-3">
        {categories.map((category) => {

          const colors = getCategoryColors(category.icon)
          const count = listings.filter((listing) => listing.categoryId === category.id).length
          
          return (
            <Link
              key={category.id}
              to={`/listings?category=${category.slug}`}
              className={`group flex flex-col items-center gap-2.5 px-2 py-[18px] rounded-2xl border border-line bg-white text-sm font-medium transition hover:-translate-y-1 hover:shadow-md ${colors.borderClass}`}
            >
              <span
                className={`w-[46px] h-[46px] flex items-center justify-center rounded-[14px] text-xl transition-transform group-hover:scale-110 group-hover:-rotate-6 ${colors.softClass} ${colors.textClass}`}
              >
                <FontAwesomeIcon icon={CATEGORY_ICONS[category.icon] ?? DEFAULT_CATEGORY_ICON} />
              </span>
              <span className="text-center leading-tight">
                {isTr ? category.nameTr : category.nameEn}
                <span className="block mt-1 text-xs font-normal text-muted">{t('home.categories.count', { count })}</span>
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default CategoriesSection