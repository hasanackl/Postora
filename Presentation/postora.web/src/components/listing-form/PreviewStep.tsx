import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import { useAppData } from '../../hooks/useAppData'
import type { ListingFormValues } from '../../schemas/listingSchemas'
import { formatPrice } from '../../utils/formatPrice'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from '../../constants/categoryIcons'
import ListingGallery from '../listing/ListingGallery'

function PreviewStep() {
  const { t, i18n } = useTranslation()
  const { data } = useAppData()
  const { getValues } = useFormContext<ListingFormValues>()
  const values = getValues()
  const isTr = i18n.language === 'tr'

  const category = data.categories.find((item) => item.id === Number(values.categoryId))
  const subcategory = data.subcategories.find((item) => item.id === Number(values.subcategoryId))
  const city = data.cities.find((item) => item.id === Number(values.cityId))
  const district = data.districts.find((item) => item.id === Number(values.districtId))
  const categoryName = category ? (isTr ? category.nameTr : category.nameEn) : ''
  const subcategoryName = subcategory ? (isTr ? subcategory.nameTr : subcategory.nameEn) : ''
  const categoryIcon = CATEGORY_ICONS[category?.icon ?? ''] ?? DEFAULT_CATEGORY_ICON

  return (
    <div className="flex flex-col gap-5">
      <p className="p-3 rounded-xl bg-mint text-sm text-primary-dark">{t('listingForm.previewHint')}</p>

      <ListingGallery
        photos={values.photos.map((photo) => photo.url)}
        title={values.title}
        placeholderIcon={categoryIcon}
      />

      <div>
        <p className="text-sm text-muted">
            {categoryName} › {subcategoryName} · {district?.name}, {city?.name}
        </p>
        <h2 className="mt-1 font-heading text-2xl font-bold">{values.title}</h2>
        <p className="mt-2 font-heading text-2xl font-bold text-primary">{formatPrice(Number(values.price))}</p>
      </div>

      <p className="whitespace-pre-line leading-relaxed">{values.description}</p>
    </div>
  )
}

export default PreviewStep