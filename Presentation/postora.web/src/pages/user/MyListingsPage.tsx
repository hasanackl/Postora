import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faList, faPlus } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { countListingsByStatus, selectMyListings } from '../../store/selectors'
import { isListingStatus } from '../../utils/listingStatus'
import type { ListingStatus, ListingView } from '../../types/listing'
import { getButtonClass } from '../../constants/buttonStyles'
import StatusTabs from '../../components/my-listings/StatusTabs'
import MyListingRow from '../../components/my-listings/MyListingRow'
import EmptyState from '../../components/common/EmptyState'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import Button from '../../components/common/Button'

function MyListingsPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const [deleteTarget, setDeleteTarget] = useState<ListingView | null>(null)

  if (!user) {
    return null
  }

  const myListings = selectMyListings(data, user.id)
  const statusParam = searchParams.get('status')
  const currentStatus = isListingStatus(statusParam) ? statusParam : null
  const visibleListings = currentStatus
    ? myListings.filter((listing) => listing.status === currentStatus)
    : myListings

  function changeStatus(status: ListingStatus | null) {
    setSearchParams(status ? { status } : {})
  }

  function archiveListing(listing: ListingView) {
    dispatch({ type: 'listing/archived', listingId: listing.id, date: new Date().toISOString() })
    toast.success('toast.listingArchived')
  }

  function confirmDelete() {
    if (!deleteTarget) return

    dispatch({ type: 'listing/deleted', listingId: deleteTarget.id })
    toast.success('toast.listingDeleted')
    setDeleteTarget(null)
  }

  const newListingLink = (
    <Link to="/my-listings/new" className={`${getButtonClass('accent')} gap-2`}>
      <FontAwesomeIcon icon={faPlus} />
      {t('userNav.newListing')}
    </Link>
  )

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('myListings.title')} | Postora`}</title>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('myListings.title')}</h1>
          <p className="mt-1 text-sm text-muted">{t('myListings.subtitle')}</p>
        </div>
        {newListingLink}
      </div>

      {myListings.length === 0 ? (
        <EmptyState
          icon={faList}
          title={t('myListings.emptyTitle')}
          text={t('myListings.emptyText')}
          action={newListingLink}
        />
      ) : (
        <>
          <StatusTabs
            current={currentStatus}
            total={myListings.length}
            counts={countListingsByStatus(myListings)}
            onChange={changeStatus}
          />

          {visibleListings.length === 0 ? (
            <EmptyState
              icon={faList}
              title={t('myListings.filteredEmpty')}
              action={
                <Button variant="secondary" onClick={() => changeStatus(null)}>
                  {t('myListings.showAll')}
                </Button>
              }
            />
          ) : (
            <ul className="flex flex-col gap-3">
              {visibleListings.map((listing) => (
                <MyListingRow
                  key={listing.id}
                  listing={listing}
                  onArchive={archiveListing}
                  onDelete={setDeleteTarget}
                />
              ))}
            </ul>
          )}
        </>
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        title={t('myListings.deleteTitle')}
        message={t('myListings.deleteMessage', { title: deleteTarget?.title ?? '' })}
        confirmLabel={t('myListings.delete')}
        tone="danger"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

export default MyListingsPage
