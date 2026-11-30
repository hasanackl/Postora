import { useDeferredValue, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { selectApprovedListings } from '../../store/selectors'
import {
  filterListings,
  getFilterDraft,
  parseCatalogFilters,
  parseSort,
  setParam,
  sortListings,
} from '../../utils/catalogFilters'
import { clampPage, getTotalPages, paginate, parsePage } from '../../utils/pagination'
import { CATALOG_PAGE_SIZE, DEFAULT_SORT, SORT_OPTIONS } from '../../constants/catalog'
import type { CatalogFilterDraft } from '../../types/catalogFilterDraft'
import ListingCard from '../../components/listing/ListingCard'
import FilterPanel from '../../components/listing/FilterPanel'
import ActiveFilterChips from '../../components/listing/ActiveFilterChips'
import EmptyState from '../../components/common/EmptyState'
import Button from '../../components/common/Button'
import SelectInput from '../../components/common/SelectInput'
import Pagination from '../../components/common/Pagination'

function ListingsPage() {
  const { t } = useTranslation()
  const { data } = useAppData()
  const [searchParams, setSearchParams] = useSearchParams()

  const allListings = useMemo(() => selectApprovedListings(data), [data])
  const filters = useMemo(
    () => parseCatalogFilters(searchParams, data.categories, data.subcategories),
    [searchParams, data.categories, data.subcategories],
  )
  const deferredFilters = useDeferredValue(filters)
  const isUpdating = filters !== deferredFilters
  const sort = parseSort(searchParams.get('sort'))

  const filteredListings = useMemo(
    () => filterListings(allListings, deferredFilters),
    [allListings, deferredFilters],
  )
  const sortedListings = useMemo(
    () => sortListings(filteredListings, sort),
    [filteredListings, sort],
  )

  const totalPages = getTotalPages(sortedListings.length, CATALOG_PAGE_SIZE)
  const currentPage = clampPage(parsePage(searchParams.get('page')), totalPages)
  const pageListings = paginate(sortedListings, currentPage, CATALOG_PAGE_SIZE)

  function updateParams(change: (params: URLSearchParams) => void) {
    const next = new URLSearchParams(searchParams)
    change(next)
    setSearchParams(next)
  }

  function applyFilters(values: CatalogFilterDraft) {
    updateParams((params) => {
      setParam(params, 'category', values.category)
      setParam(params, 'sub', values.subcategory)
      setParam(params, 'city', values.city)
      setParam(params, 'minPrice', values.minPrice)
      setParam(params, 'maxPrice', values.maxPrice)
      params.delete('page')
    })
  }

  function removeFilter(key: string) {
    updateParams((params) => {
      params.delete(key)
      if (key === 'category') params.delete('sub')
      params.delete('page')
    })
  }

  function changeSort(value: string) {
    updateParams((params) => {
      setParam(params, 'sort', value === DEFAULT_SORT ? '' : value)
      params.delete('page')
    })
  }

  function changePage(page: number) {
    updateParams((params) => {
      setParam(params, 'page', page === 1 ? '' : String(page))
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function clearFilters() {
    setSearchParams({})
  }

  return (
    <section className="page-container pt-7 pb-14 flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">
            {t('catalog.title')}
          </h1>
          <p className="mt-1 text-sm text-muted" aria-live="polite">
            {t('catalog.count', { count: sortedListings.length })}
          </p>
        </div>

        <div className="w-full sm:w-56">
          <SelectInput
            label={t('catalog.sort')}
            value={sort}
            onChange={(e) => changeSort(e.target.value)}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {t(`catalog.sortOptions.${option}`)}
              </option>
            ))}
          </SelectInput>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr] items-start">
        <aside>
          <FilterPanel
            key={searchParams.toString()}
            initialValues={getFilterDraft(searchParams)}
            onApply={applyFilters}
            onClear={clearFilters}
          />
        </aside>

        <div className="flex flex-col gap-4">
          <ActiveFilterChips filters={filters} onRemove={removeFilter} onClear={clearFilters} />

          {pageListings.length === 0 ? (
            <EmptyState
              icon={faMagnifyingGlass}
              title={t('catalog.empty')}
              text={t('catalog.emptyText')}
              action={
                <Button variant="secondary" onClick={clearFilters}>
                  {t('catalog.clear')}
                </Button>
              }
            />
          ) : (
            <div
              className={`grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4 transition-opacity ${isUpdating ? 'opacity-60' : ''}`}
            >
              {pageListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={changePage} />
        </div>
      </div>
    </section>
  )
}

export default ListingsPage
