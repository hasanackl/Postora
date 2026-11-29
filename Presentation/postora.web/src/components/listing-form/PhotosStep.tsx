import { useTranslation } from 'react-i18next'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faTrashCan } from '@fortawesome/free-solid-svg-icons'
import type { ListingFormValues } from '../../schemas/listingSchemas'
import TextInput from '../common/TextInput'
import Button from '../common/Button'

const MAX_PHOTOS = 8

function PhotosStep() {
  const { t } = useTranslation()
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<ListingFormValues>()
  const { fields, append, remove } = useFieldArray({ control, name: 'photos' })

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">{t('listingForm.photosHint', { max: MAX_PHOTOS })}</p>

      {fields.length === 0 && (
        <p className="p-4 rounded-xl bg-page text-sm text-muted">{t('listingForm.noPhotos')}</p>
      )}

      {fields.map((field, index) => (
        <div key={field.id} className="flex items-start gap-2">
          <div className="flex-1 min-w-0">
            <TextInput
              label={t('listingForm.photoUrl', { number: index + 1 })}
              type="url"
              placeholder="https://"
              error={errors.photos?.[index]?.url?.message}
              {...register(`photos.${index}.url`)}
            />
          </div>
          <Button
            variant="ghost"
            onClick={() => remove(index)}
            aria-label={t('listingForm.removePhoto', { number: index + 1 })}
            className="mt-7 w-11 px-0 shrink-0"
          >
            <FontAwesomeIcon icon={faTrashCan} />
          </Button>
        </div>
      ))}

      {fields.length < MAX_PHOTOS && (
        <Button variant="secondary" onClick={() => append({ url: '' })} className="self-start">
          <FontAwesomeIcon icon={faPlus} />
          {t('listingForm.addPhoto')}
        </Button>
      )}
    </div>
  )
}

export default PhotosStep