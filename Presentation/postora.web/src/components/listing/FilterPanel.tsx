import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useAppData } from '../../hooks/useAppData'
import type { CatalogFilterDraft } from '../../types/catalogFilterDraft'
import SelectInput from '../common/SelectInput'
import TextInput from '../common/TextInput'
import Button from '../common/Button'

type FilterPanelProps = {
  initialValues: CatalogFilterDraft
  onApply: (values: CatalogFilterDraft) => void
  onClear: () => void
}

function FilterPanel({ initialValues, onApply, onClear }: FilterPanelProps) {
  const { t, i18n } = useTranslation()
  const { data } = useAppData()
  const [draft, setDraft] = useState(initialValues)
  const isTr = i18n.language === 'tr'
  const selectedCategory = data.categories.find((item) => item.slug === draft.category)
  const subcategories = data.subcategories.filter((item) => item.categoryId === selectedCategory?.id)

  function updateCategory(value: string) {
    setDraft((current) => ({ ...current, category: value, subcategory: '' }))
  }

  function updateField(field: keyof CatalogFilterDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onApply(draft)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 p-5 rounded-[18px] border border-line bg-white lg:sticky lg:top-4"
    >
      <h2 className="sm:col-span-2 lg:col-span-1 font-heading text-lg font-bold">{t('catalog.filters')}</h2>

      <SelectInput
        label={t('catalog.category')}
        placeholder={t('catalog.allCategories')}
        value={draft.category}
        onChange={(e) => updateCategory(e.target.value)}
      >
        {data.categories.map((category) => (
          <option key={category.id} value={category.slug}>
            {isTr ? category.nameTr : category.nameEn}
          </option>
        ))}
      </SelectInput>

      <SelectInput
        label={t('catalog.subcategory')}
        placeholder={selectedCategory ? t('catalog.allSubcategories') : t('catalog.selectCategoryFirst')}
        value={draft.subcategory}
        onChange={(e) => updateField('subcategory', e.target.value)}
      >
        {subcategories.map((subcategory) => (
          <option key={subcategory.id} value={subcategory.slug}>
            {isTr ? subcategory.nameTr : subcategory.nameEn}
          </option>
        ))}
      </SelectInput>

      <SelectInput
        label={t('catalog.city')}
        placeholder={t('catalog.allCities')}
        value={draft.city}
        onChange={(e) => updateField('city', e.target.value)}
      >
        {data.cities.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}
          </option>
        ))}
      </SelectInput>

      <div className="grid grid-cols-2 gap-3">
        <TextInput
          label={t('catalog.minPrice')}
          type="number"
          inputMode="numeric"
          min={0}
          value={draft.minPrice}
          onChange={(e) => updateField('minPrice', e.target.value)}
        />
        <TextInput
          label={t('catalog.maxPrice')}
          type="number"
          inputMode="numeric"
          min={0}
          value={draft.maxPrice}
          onChange={(e) => updateField('maxPrice', e.target.value)}
        />
      </div>

      <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-2">
        <Button type="submit" fullWidth>
          {t('catalog.apply')}
        </Button>
        <Button variant="ghost" fullWidth onClick={onClear}>
          {t('catalog.clear')}
        </Button>
      </div>
    </form>
  )
}

export default FilterPanel