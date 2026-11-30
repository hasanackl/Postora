import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight, faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import { listingSchema } from '../../schemas/listingSchemas'
import type { ListingFormValues } from '../../schemas/listingSchemas'
import type { ListingSaveStatus } from '../../utils/listingForm'
import StepIndicator from './StepIndicator'
import BasicInfoStep from './BasicInfoStep'
import PriceLocationStep from './PriceLocationStep'
import PhotosStep from './PhotosStep'
import PreviewStep from './PreviewStep'
import Button from '../common/Button'

type FormStep = {
  titleKey: string
  fields: (keyof ListingFormValues)[]
}

const STEPS: FormStep[] = [
  { titleKey: 'listingForm.steps.basic', fields: ['title', 'categoryId', 'subcategoryId', 'description'] },
  { titleKey: 'listingForm.steps.priceLocation', fields: ['price', 'cityId', 'districtId'] },
  { titleKey: 'listingForm.steps.photos', fields: ['photos'] },
  { titleKey: 'listingForm.steps.preview', fields: [] },
]

type ListingFormWizardProps = {
  defaultValues: ListingFormValues
  onSave: (values: ListingFormValues, status: ListingSaveStatus) => void
}

function ListingFormWizard({ defaultValues, onSave }: ListingFormWizardProps) {
  const { t } = useTranslation()
  const [stepIndex, setStepIndex] = useState(0)

  const form = useForm<ListingFormValues>({
    resolver: zodResolver(listingSchema),
    defaultValues,
  })

  const isLastStep = stepIndex === STEPS.length - 1

  function changeStep(index: number) {
    setStepIndex(index)
    window.scrollTo({ top: 0 })
  }

  async function goNext() {
    const isValid = await form.trigger(STEPS[stepIndex].fields)

    if (isValid) {
      changeStep(stepIndex + 1)
    }
  }

  function save(status: ListingSaveStatus) {
    return form.handleSubmit((values) => onSave(values, status))
  }

  return (
    <>
      <StepIndicator stepKeys={STEPS.map((step) => step.titleKey)} currentIndex={stepIndex} />

      <FormProvider {...form}>
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            if (!isLastStep) goNext()
          }}
          className="p-5 sm:p-6 rounded-2xl bg-white border border-line flex flex-col gap-6"
        >
          <h2 className="font-heading text-lg font-bold">{t(STEPS[stepIndex].titleKey)}</h2>

          {stepIndex === 0 && <BasicInfoStep />}
          {stepIndex === 1 && <PriceLocationStep />}
          {stepIndex === 2 && <PhotosStep />}
          {stepIndex === 3 && <PreviewStep />}

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-line">
            {stepIndex > 0 && (
              <Button variant="ghost" onClick={() => changeStep(stepIndex - 1)}>
                <FontAwesomeIcon icon={faArrowLeft} />
                {t('listingForm.back')}
              </Button>
            )}

            <div className="ml-auto flex flex-wrap gap-3">
              {isLastStep ? (
                <>
                  <Button variant="secondary" onClick={save('draft')} disabled={form.formState.isSubmitting}>
                    {t('listingForm.saveDraft')}
                  </Button>
                  <Button variant="accent" onClick={save('pending')} disabled={form.formState.isSubmitting}>
                    <FontAwesomeIcon icon={faPaperPlane} />
                    {t('listingForm.submit')}
                  </Button>
                </>
              ) : (
                <Button type="submit">
                  {t('listingForm.next')}
                  <FontAwesomeIcon icon={faArrowRight} />
                </Button>
              )}
            </div>
          </div>
        </form>
      </FormProvider>
    </>
  )
}

export default ListingFormWizard