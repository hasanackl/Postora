import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faLock, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import type { ListingFormValues } from '../../schemas/listingSchemas'
import { toFormValues, toListingFields } from '../../utils/listingForm'
import type { ListingSaveStatus } from '../../utils/listingForm'
import { canEditListing } from '../../utils/listingStatus'
import type { Listing } from '../../types/listing'
import { getButtonClass } from '../../constants/buttonStyles'
import ListingFormWizard from '../../components/listing-form/ListingFormWizard'
import RejectReasonNotice from '../../components/my-listings/RejectReasonNotice'
import StatusBadge from '../../components/common/StatusBadge'
import EmptyState from '../../components/common/EmptyState'

function EditListingPage() {
  const { id } = useParams()
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const navigate = useNavigate()

  const listing = data.listings.find((item) => item.id === Number(id) && item.ownerId === user?.id)

  const backLink = (
    <Link to="/my-listings" className={getButtonClass()}>
      {t('editListing.backToListings')}
    </Link>
  )

  if (!listing) {
    return (
      <>
        <title>{`${t('editListing.notFoundTitle')} | Postora`}</title>
        <EmptyState
          icon={faMagnifyingGlass}
          title={t('editListing.notFoundTitle')}
          text={t('editListing.notFoundText')}
          action={backLink}
        />
      </>
    )
  }

  if (!canEditListing(listing)) {
    return (
      <>
        <title>{`${t('editListing.lockedTitle')} | Postora`}</title>
        <EmptyState
          icon={faLock}
          title={t('editListing.lockedTitle')}
          text={t('editListing.lockedText')}
          action={
            <div className="flex flex-col items-center gap-4">
              <StatusBadge status={listing.status} />
              {backLink}
            </div>
          }
        />
      </>
    )
  }

  const editingListing = listing

  function updateListing(values: ListingFormValues, status: ListingSaveStatus) {
    const updated: Listing = {
      ...editingListing,
      ...toListingFields(values),
      status,
      rejectReason: undefined,
      updatedDate: new Date().toISOString(),
    }

    dispatch({ type: 'listing/updated', listing: updated })
    toast.success(status === 'draft' ? 'toast.draftSaved' : 'toast.listingSent')
    navigate('/my-listings')
  }

  return (
    <div className="flex flex-col gap-6">
      <title>{`${t('editListing.pageTitle')} | Postora`}</title>

      <div className="flex flex-col gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('editListing.pageTitle')}</h1>
            <StatusBadge status={listing.status} />
          </div>
          <p className="mt-1 text-sm text-muted">{t('editListing.pageText')}</p>
        </div>

        {listing.rejectReason && <RejectReasonNotice reason={listing.rejectReason} />}
      </div>

      <ListingFormWizard key={listing.id} defaultValues={toFormValues(listing)} onSave={updateListing} />
    </div>
  )
}

export default EditListingPage