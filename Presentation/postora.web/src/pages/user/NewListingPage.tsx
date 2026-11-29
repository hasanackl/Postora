import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight, faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { listingSchema } from '../../schemas/listingSchemas'
import type { ListingFormValues } from '../../schemas/listingSchemas'
import { EMPTY_LISTING_FORM, toListingFields } from '../../utils/listingForm'
import { nextId } from '../../utils/nextId'
import type { Listing } from '../../types/listing'
import StepIndicator from '../../components/listing-form/StepIndicator'
import BasicInfoStep from '../../components/listing-form/BasicInfoStep'
import PriceLocationStep from '../../components/listing-form/PriceLocationStep'
import PhotosStep from '../../components/listing-form/PhotosStep'
import PreviewStep from '../../components/listing-form/PreviewStep'
import Button from '../../components/common/Button'

type FormStep = {
  titleKey: string
  fields: (keyof ListingFormValues)[]
}

const STEPS: FormStep[] = [
  { titleKey: 'listingForm.steps.basic', fields: ['title', 'categoryId', 'description'] },
  { titleKey: 'listingForm.steps.priceLocation', fields: ['price', 'cityId', 'districtId'] },
  { titleKey: 'listingForm.steps.photos', fields: ['photos'] },
  { titleKey: 'listingForm.steps.preview', fields: [] },
]

function NewListingPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const navigate = useNavigate()
  const [stepIndex, setStepIndex] = useState(0)

  const form = useForm<ListingFormValues>({
    resolver: zodResolver(listingSchema),
    defaultValues: EMPTY_LISTING_FORM,
  })

  if (!user) {
    return null
  }

  const ownerId = user.id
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

  function save(status: 'draft' | 'pending') {
    return form.handleSubmit((values) => {
      const now = new Date().toISOString()

      const listing: Listing = {
        id: nextId(data.listings),
        ...toListingFields(values),
        ownerId,
        status,
        createdDate: now,
        updatedDate: now,
      }

      dispatch({ type: 'listing/created', listing })
      toast.success(status === 'draft' ? 'toast.draftSaved' : 'toast.listingSent')
      navigate('/my-listings')
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <title>{`${t('listingForm.pageTitle')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('listingForm.pageTitle')}</h1>
        <p className="mt-1 text-sm text-muted">{t('listingForm.pageText')}</p>
      </div>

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
    </div>
  )
}

export default NewListingPage