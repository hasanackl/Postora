import { useTranslation } from 'react-i18next'
import { useFormContext, useWatch } from 'react-hook-form'
import { useAppData } from '../../hooks/useAppData'
import type { ListingFormValues } from '../../schemas/listingSchemas'
import TextInput from '../common/TextInput'
import SelectInput from '../common/SelectInput'
import TextArea from '../common/TextArea'

function BasicInfoStep() {
  const { t, i18n } = useTranslation()
  const { data } = useAppData()
  const {
    control,
    register,
    setValue,
    formState: { errors },
  } = useFormContext<ListingFormValues>()
  const isTr = i18n.language === 'tr'

  const categoryId = useWatch({ control, name: 'categoryId' })
  const subcategories = data.subcategories.filter((item) => item.categoryId === Number(categoryId))

  return (
    <div className="flex flex-col gap-4">
      <TextInput
        label={t('listingForm.title')}
        hint={t('listingForm.titleHint')}
        maxLength={80}
        error={errors.title?.message}
        {...register('title')}
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <SelectInput
          label={t('listingForm.category')}
          placeholder={t('listingForm.selectCategory')}
          error={errors.categoryId?.message}
          {...register('categoryId', {
            onChange: () => setValue('subcategoryId', ''),
          })}
        >
          {data.categories.map((category) => (
            <option key={category.id} value={category.id}>
              {isTr ? category.nameTr : category.nameEn}
            </option>
          ))}
        </SelectInput>

        <SelectInput
          label={t('listingForm.subcategory')}
          placeholder={categoryId ? t('listingForm.selectSubcategory') : t('listingForm.selectCategoryFirst')}
          error={errors.subcategoryId?.message}
          {...register('subcategoryId')}
        >
          {subcategories.map((subcategory) => (
            <option key={subcategory.id} value={subcategory.id}>
              {isTr ? subcategory.nameTr : subcategory.nameEn}
            </option>
          ))}
        </SelectInput>
      </div>

      <TextArea
        label={t('listingForm.description')}
        hint={t('listingForm.descriptionHint')}
        rows={6}
        error={errors.description?.message}
        {...register('description')}
      />
    </div>
  )
}

export default BasicInfoStep