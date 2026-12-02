import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faCircleCheck, faList } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { countListingsByStatus, selectModerationListings } from '../../store/selectors'
import { isListingStatus } from '../../utils/listingStatus'
import type { ListingStatus, ModerationFilter, ModerationListing } from '../../types/listing'
import StatusTabs from '../../components/my-listings/StatusTabs'
import ModerationCard from '../../components/admin/ModerationCard'
import ReasonDialog from '../../components/common/ReasonDialog'
import EmptyState from '../../components/common/EmptyState'

function AdminListingsPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rejectTarget, setRejectTarget] = useState<ModerationListing | null>(null)

  if (!user) {
    return null
  }

  const adminId = user.id
  const statusParam = searchParams.get('status')
  let filter: ModerationFilter = 'pending'
  if (statusParam === 'all') filter = 'all'
  else if (isListingStatus(statusParam)) filter = statusParam

  const listings = selectModerationListings(data, filter)

  function changeStatus(status: ListingStatus | null) {
    if (status === null) setSearchParams({ status: 'all' })
    else if (status === 'pending') setSearchParams({})
    else setSearchParams({ status })
  }

  function approveListing(listing: ModerationListing) {
    dispatch({ type: 'listing/approved', listingId: listing.id, adminId, date: new Date().toISOString() })
    toast.success('toast.listingApproved')
  }

  function rejectListing(reason: string) {
    if (!rejectTarget) return

    dispatch({
      type: 'listing/rejected',
      listingId: rejectTarget.id,
      adminId,
      reason,
      date: new Date().toISOString(),
    })
    toast.success('toast.listingRejected')
    setRejectTarget(null)
  }

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('adminListings.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('adminListings.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('adminListings.subtitle')}</p>
      </div>

      <StatusTabs
        current={filter === 'all' ? null : filter}
        total={data.listings.length}
        counts={countListingsByStatus(data.listings)}
        onChange={changeStatus}
      />

      {listings.length === 0 ? (
        <EmptyState
          icon={filter === 'pending' ? faCircleCheck : faList}
          title={filter === 'pending' ? t('adminListings.emptyPending') : t('adminListings.empty')}
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {listings.map((listing) => (
            <ModerationCard
              key={listing.id}
              listing={listing}
              onApprove={approveListing}
              onReject={setRejectTarget}
            />
          ))}
        </ul>
      )}

      {rejectTarget && (
        <ReasonDialog
          key={rejectTarget.id}
          title={t('rejectDialog.title')}
          message={t('rejectDialog.text', { title: rejectTarget.title })}
          label={t('rejectDialog.reason')}
          hint={t('rejectDialog.reasonHint')}
          submitLabel={t('rejectDialog.submit')}
          onSubmit={rejectListing}
          onClose={() => setRejectTarget(null)}
        />
      )}
    </div>
  )
}

export default AdminListingsPage