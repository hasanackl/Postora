import { useTranslation } from 'react-i18next'
import { useFormContext, useWatch } from 'react-hook-form'
import { useAppData } from '../../hooks/useAppData'
import type { ListingFormValues } from '../../schemas/listingSchemas'
import TextInput from '../common/TextInput'
import SelectInput from '../common/SelectInput'

function PriceLocationStep() {
  const { t } = useTranslation()
  const { data } = useAppData()
  const {
    control,
    register,
    setValue,
    formState: { errors },
  } = useFormContext<ListingFormValues>()

  const cityId = useWatch({ control, name: 'cityId' })
  const districts = data.districts.filter((district) => district.cityId === Number(cityId))

  return (
    <div className="flex flex-col gap-4">
      <TextInput
        label={t('listingForm.price')}
        type="number"
        inputMode="numeric"
        min={1}
        step={1}
        error={errors.price?.message}
        {...register('price')}
      />

      <SelectInput
        label={t('listingForm.city')}
        placeholder={t('listingForm.selectCity')}
        error={errors.cityId?.message}
        {...register('cityId', {
          onChange: () => setValue('districtId', ''),
        })}
      >
        {data.cities.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}
          </option>
        ))}
      </SelectInput>

      <SelectInput
        label={t('listingForm.district')}
        placeholder={cityId ? t('listingForm.selectDistrict') : t('listingForm.selectCityFirst')}
        error={errors.districtId?.message}
        {...register('districtId')}
      >
        {districts.map((district) => (
          <option key={district.id} value={district.id}>
            {district.name}
          </option>
        ))}
      </SelectInput>
    </div>
  )
}

export default PriceLocationStep