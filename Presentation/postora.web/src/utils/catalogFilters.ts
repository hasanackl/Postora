import type { Category } from '../types/category'
import type { ListingView } from '../types/listing'
import type { CatalogFilters } from '../types/catalogFilters'
import type { CatalogFilterDraft } from '../types/catalogFilterDraft'
import type { CatalogSort } from '../types/catalogSort'
import { DEFAULT_SORT, SORT_OPTIONS } from '../constants/catalog'
import type { Subcategory } from '../types/subcategory'

function toNonNegativeNumber(value: string | null) {
  if (!value) return null

  const number = Number(value)
  if (!Number.isFinite(number) || number < 0) return null

  return number
}

export function parseCatalogFilters(
  params: URLSearchParams,
  categories: Category[],
  subcategories: Subcategory[],
): CatalogFilters {
  const category = categories.find((item) => item.slug === params.get('category'))
  const subcategory = subcategories.find(
    (item) => item.slug === params.get('sub') && item.categoryId === category?.id,
  )

  return {
    q: (params.get('q') ?? '').trim(),
    categoryId: category?.id ?? null,
    subcategoryId: subcategory?.id ?? null,
    cityId: toNonNegativeNumber(params.get('city')),
    minPrice: toNonNegativeNumber(params.get('minPrice')),
    maxPrice: toNonNegativeNumber(params.get('maxPrice')),
  }
}

export function getFilterDraft(params: URLSearchParams): CatalogFilterDraft {
  return {
    category: params.get('category') ?? '',
    subcategory: params.get('sub') ?? '',
    city: params.get('city') ?? '',
    minPrice: params.get('minPrice') ?? '',
    maxPrice: params.get('maxPrice') ?? '',
  }
}

export function setParam(params: URLSearchParams, key: string, value: string) {
  const trimmed = value.trim()

  if (trimmed) params.set(key, trimmed)
  else params.delete(key)
}

function normalizeSearchText(text: string) {
  return text.toLocaleLowerCase('tr')
}

export function filterListings(listings: ListingView[], filters: CatalogFilters): ListingView[] {
  const query = normalizeSearchText(filters.q)

  return listings.filter((listing) => {
    if (query) {
      const searchable = normalizeSearchText(
        [
          listing.title,
          listing.categoryNameTr,
          listing.categoryNameEn,
          listing.subcategoryNameTr,
          listing.subcategoryNameEn,
          listing.cityName,
          listing.districtName,
        ].join(' '),
      )
      if (!searchable.includes(query)) return false
    }

    if (filters.categoryId !== null && listing.categoryId !== filters.categoryId) return false
    if (filters.subcategoryId !== null && listing.subcategoryId !== filters.subcategoryId) return false
    if (filters.cityId !== null && listing.cityId !== filters.cityId) return false
    if (filters.minPrice !== null && listing.price < filters.minPrice) return false
    if (filters.maxPrice !== null && listing.price > filters.maxPrice) return false

    return true
  })
}

export function parseSort(value: string | null): CatalogSort {
  return SORT_OPTIONS.find((option) => option === value) ?? DEFAULT_SORT
}

export function sortListings(listings: ListingView[], sort: CatalogSort): ListingView[] {
  const sorted = [...listings]

  if (sort === 'priceAsc') sorted.sort((a, b) => a.price - b.price)
  else if (sort === 'priceDesc') sorted.sort((a, b) => b.price - a.price)
  else sorted.sort((a, b) => b.createdDate.localeCompare(a.createdDate))

  return sorted
}