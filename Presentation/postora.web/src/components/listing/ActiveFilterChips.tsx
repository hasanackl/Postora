import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import type { CatalogFilters } from '../../types/catalogFilters'
import { formatPrice } from '../../utils/formatPrice'

type ActiveFilterChipsProps = {
  filters: CatalogFilters
  onRemove: (key: string) => void
  onClear: () => void
}

function ActiveFilterChips({ filters, onRemove, onClear }: ActiveFilterChipsProps) {
  const { t, i18n } = useTranslation()
  const { data } = useAppData()
  const isTr = i18n.language === 'tr'

  const category = data.categories.find((item) => item.id === filters.categoryId)
  const subcategory = data.subcategories.find((item) => item.id === filters.subcategoryId)
  const city = data.cities.find((item) => item.id === filters.cityId)

  const chips: { key: string; label: string }[] = []
  if (filters.q) chips.push({ key: 'q', label: `"${filters.q}"` })
  if (category) chips.push({ key: 'category', label: isTr ? category.nameTr : category.nameEn })
  if (subcategory) chips.push({ key: 'sub', label: isTr ? subcategory.nameTr : subcategory.nameEn })  
  if (city) chips.push({ key: 'city', label: city.name })
  if (filters.minPrice !== null) {
    chips.push({ key: 'minPrice', label: t('catalog.minChip', { price: formatPrice(filters.minPrice) }) })
  }
  if (filters.maxPrice !== null) {
    chips.push({ key: 'maxPrice', label: t('catalog.maxChip', { price: formatPrice(filters.maxPrice) }) })
  }

  if (chips.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={() => onRemove(chip.key)}
          aria-label={t('catalog.removeFilter', { label: chip.label })}
          className="inline-flex items-center gap-2 h-8 px-3 rounded-full bg-mint text-primary-dark text-sm font-medium hover:bg-sage"
        >
          {chip.label}
          <FontAwesomeIcon icon={faXmark} />
        </button>
      ))}
      <button type="button" onClick={onClear} className="text-sm font-semibold text-primary hover:underline">
        {t('catalog.clear')}
      </button>
    </div>
  )
}

export default ActiveFilterChips
