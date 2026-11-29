import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import type { ListingFormValues } from '../../schemas/listingSchemas'
import { EMPTY_LISTING_FORM, toListingFields } from '../../utils/listingForm'
import type { ListingSaveStatus } from '../../utils/listingForm'
import { nextId } from '../../utils/nextId'
import type { Listing } from '../../types/listing'
import ListingFormWizard from '../../components/listing-form/ListingFormWizard'

function NewListingPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const navigate = useNavigate()

  if (!user) {
    return null
  }

  const ownerId = user.id

  function createListing(values: ListingFormValues, status: ListingSaveStatus) {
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
  }

  return (
    <div className="flex flex-col gap-6">
      <title>{`${t('listingForm.pageTitle')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('listingForm.pageTitle')}</h1>
        <p className="mt-1 text-sm text-muted">{t('listingForm.pageText')}</p>
      </div>

      <ListingFormWizard defaultValues={EMPTY_LISTING_FORM} onSave={createListing} />
    </div>
  )
}

export default NewListingPage