import { useEffect, useId, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import type { OrderView } from '../../types/order'
import { reviewSchema } from '../../schemas/reviewSchemas'
import type { ReviewFormValues } from '../../schemas/reviewSchemas'
import TextArea from '../common/TextArea'
import Button from '../common/Button'

const RATINGS = ['1', '2', '3', '4', '5'] as const

type ReviewDialogProps = {
  order: OrderView
  onSubmit: (rating: number, text: string) => void
  onClose: () => void
}

function ReviewDialog({ order, onSubmit, onClose }: ReviewDialogProps) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { text: '' },
  })

  const rating = useWatch({ control, name: 'rating' })

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="m-auto w-[min(480px,calc(100%-32px))] rounded-2xl bg-white p-6 text-ink backdrop:bg-ink/50"
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) => onSubmit(Number(values.rating), values.text))}
        className="flex flex-col gap-5"
      >
        <div>
          <h2 id={titleId} className="font-heading text-xl font-bold">
            {t('reviews.dialogTitle', { name: order.otherPartyName })}
          </h2>
          <p className="mt-1 text-sm text-muted">{order.listingTitle}</p>
        </div>

        <fieldset className="py-4 rounded-2xl bg-page text-center">
          <legend className="sr-only">{t('reviews.rating')}</legend>
          <div className="flex justify-center gap-1">
            {RATINGS.map((item) => (
              <label
                key={item}
                className="relative w-11 h-11 grid place-items-center rounded-xl text-3xl cursor-pointer transition hover:scale-110 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary"
              >
                <input type="radio" value={item} className="sr-only" {...register('rating')} />
                <span className="sr-only">{t('reviews.stars', { value: item })}</span>
                <FontAwesomeIcon icon={faStar} className={Number(item) <= Number(rating) ? 'text-amber-500' : 'text-sage'} />
              </label>
            ))}
          </div>
          <p className={`mt-2 text-sm font-medium ${errors.rating ? 'text-danger' : 'text-muted'}`} aria-live="polite">
            {errors.rating?.message ? t(errors.rating.message) : t(rating ? `reviews.labels.${rating}` : 'reviews.pick')}
          </p>
        </fieldset>

        <TextArea
          label={t('reviews.text')}
          hint={t('reviews.textHint')}
          rows={4}
          maxLength={300}
          error={errors.text?.message}
          {...register('text')}
        />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit">{t('reviews.submit')}</Button>
        </div>
      </form>
    </dialog>
  )
}

export default ReviewDialog
