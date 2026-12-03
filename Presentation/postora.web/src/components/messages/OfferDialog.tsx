import { useEffect, useId, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { formatPrice } from '../../utils/formatPrice'
import { isValidOfferPrice } from '../../utils/offerRules'
import TextInput from '../common/TextInput'
import Button from '../common/Button'

type OfferDialogProps = {
  listingPrice: number
  onSubmit: (price: number) => void
  onClose: () => void
}

function OfferDialog({ listingPrice, onSubmit, onClose }: OfferDialogProps) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [price, setPrice] = useState('')
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    if (isValidOfferPrice(Number(price), listingPrice)) {
      onSubmit(Number(price))
    } else {
      setHasError(true)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="m-auto w-[min(420px,calc(100%-32px))] rounded-2xl bg-white p-6 text-ink backdrop:bg-ink/50"
    >
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <h2 id={titleId} className="font-heading text-xl font-bold">
            {t('messages.makeOffer')}
          </h2>
          <p className="mt-1 text-sm text-muted">{t('messages.listingPrice', { price: formatPrice(listingPrice) })}</p>
        </div>

        <TextInput
          label={t('messages.offerPrice')}
          type="number"
          inputMode="numeric"
          autoFocus
          value={price}
          onChange={(e) => {
            setPrice(e.target.value)
            setHasError(false)
          }}
          error={hasError ? 'validation.offerPrice' : undefined}
        />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit">{t('messages.sendOffer')}</Button>
        </div>
      </form>
    </dialog>
  )
}

export default OfferDialog