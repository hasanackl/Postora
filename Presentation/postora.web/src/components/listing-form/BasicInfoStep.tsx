import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import { useAppData } from '../../hooks/useAppData'
import type { ListingFormValues } from '../../schemas/listingSchemas'
import TextInput from '../common/TextInput'
import SelectInput from '../common/SelectInput'
import TextArea from '../common/TextArea'

function BasicInfoStep() {
  const { t, i18n } = useTranslation()
  const { data } = useAppData()
  const {
    register,
    formState: { errors },
  } = useFormContext<ListingFormValues>()
  const isTr = i18n.language === 'tr'

  return (
    <div className="flex flex-col gap-4">
      <TextInput
        label={t('listingForm.title')}
        hint={t('listingForm.titleHint')}
        maxLength={80}
        error={errors.title?.message}
        {...register('title')}
      />

      <SelectInput
        label={t('listingForm.category')}
        placeholder={t('listingForm.selectCategory')}
        error={errors.categoryId?.message}
        {...register('categoryId')}
      >
        {data.categories.map((category) => (
          <option key={category.id} value={category.id}>
            {isTr ? category.nameTr : category.nameEn}
          </option>
        ))}
      </SelectInput>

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