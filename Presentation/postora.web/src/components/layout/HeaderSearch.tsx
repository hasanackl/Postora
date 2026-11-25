import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

type HeaderSearchProps = {
  initialQuery: string
}

function HeaderSearch({ initialQuery }: HeaderSearchProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [query, setQuery] = useState(initialQuery)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    const params = new URLSearchParams()
    const trimmed = query.trim()
    if (trimmed) params.set('q', trimmed)

    navigate({ pathname: '/listings', search: params.toString() })
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="order-4 lg:order-3 w-full lg:w-auto lg:flex-1 h-12 flex items-center rounded-[14px] border-[1.5px] border-primary bg-white overflow-hidden"
    >
      <label htmlFor="header-search" className="sr-only">
        {t('header.searchLabel')}
      </label>
      <FontAwesomeIcon icon={faMagnifyingGlass} className="ml-3.5 text-muted" />
      <input
        id="header-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('header.searchPlaceholder')}
        className="flex-1 min-w-0 h-full px-3 outline-none"
      />
      <button type="submit" className="h-full px-[22px] bg-primary text-white font-medium">
        {t('header.search')}
      </button>
    </form>
  )
}

export default HeaderSearch