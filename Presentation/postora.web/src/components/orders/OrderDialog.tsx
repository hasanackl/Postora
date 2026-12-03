import { useEffect, useId, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { orderSchema } from '../../schemas/orderSchemas'
import type { OrderFormValues } from '../../schemas/orderSchemas'
import type { ListingView } from '../../types/listing'
import { formatPrice } from '../../utils/formatPrice'
import { DELIVERY_ICONS, DELIVERY_METHODS } from '../../constants/delivery'
import { labelClass } from '../../constants/formClasses'
import TextInput from '../common/TextInput'
import SelectInput from '../common/SelectInput'
import TextArea from '../common/TextArea'
import Button from '../common/Button'

type OrderDialogProps = {
  open: boolean
  listing: ListingView
  price: number
  defaultValues: OrderFormValues
  onSubmit: (values: OrderFormValues) => void
  onClose: () => void
}

function OrderDialog({ open, listing, price, defaultValues, onSubmit, onClose }: OrderDialogProps) {
  const { t } = useTranslation()
  const { data } = useAppData()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues,
  })

  const method = useWatch({ control, name: 'method' })
  const cityId = useWatch({ control, name: 'cityId' })
  const districts = data.districts.filter((item) => item.cityId === Number(cityId))

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="m-auto w-[min(540px,calc(100%-32px))] max-h-[calc(100%-32px)] overflow-y-auto rounded-2xl bg-white p-6 text-ink backdrop:bg-ink/50"
    >
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <h2 id={titleId} className="font-heading text-xl font-bold">
            {t('orderForm.title')}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {listing.title} · <strong className="text-primary">{formatPrice(price)}</strong>
          </p>
        </div>

        <fieldset>
          <legend className={labelClass}>{t('orderForm.method')}</legend>
          <div className="grid grid-cols-2 gap-2">
            {DELIVERY_METHODS.map((item) => (
              <label
                key={item}
                className="flex items-center gap-2.5 p-3 rounded-xl border border-line cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-mint"
              >
                <input type="radio" value={item} className="accent-primary" {...register('method')} />
                <FontAwesomeIcon icon={DELIVERY_ICONS[item]} className="text-primary" />
                <span className="text-sm font-medium">{t(`delivery.${item}`)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid sm:grid-cols-2 gap-4">
          <TextInput
            label={t('orderForm.fullName')}
            autoComplete="name"
            error={errors.fullName?.message}
            {...register('fullName')}
          />
          <TextInput
            label={t('orderForm.phone')}
            type="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register('phone')}
          />
        </div>

        {method === 'shipping' && (
          <>
            <div className="grid sm:grid-cols-2 gap-4">
              <SelectInput
                label={t('orderForm.city')}
                placeholder={t('orderForm.selectCity')}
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
                label={t('orderForm.district')}
                placeholder={cityId ? t('orderForm.selectDistrict') : t('orderForm.selectCityFirst')}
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

            <TextArea
              label={t('orderForm.address')}
              rows={3}
              autoComplete="street-address"
              error={errors.address?.message}
              {...register('address')}
            />
          </>
        )}

        <TextArea
          label={t('orderForm.note')}
          hint={t('orderForm.noteHint')}
          rows={2}
          maxLength={200}
          error={errors.note?.message}
          {...register('note')}
        />

        <p className="flex items-start gap-2 p-3 rounded-xl bg-mint text-xs text-primary-dark">
          <FontAwesomeIcon icon={faShieldHalved} className="mt-0.5" />
          {t('orderForm.privacy')}
        </p>

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" variant="accent" disabled={isSubmitting}>
            {t('orderForm.submit')}
          </Button>
        </div>
      </form>
    </dialog>
  )
}

export default OrderDialog