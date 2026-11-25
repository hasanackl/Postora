import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import Button from '../common/Button'

function HeroSearch() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    const params = new URLSearchParams()
    const trimmed = query.trim()
    if (trimmed) params.set('q', trimmed)

    navigate({ pathname: '/listings', search: params.toString() })
  }

  return (
    <form onSubmit={handleSubmit} role="search" className="max-w-[560px] flex gap-2 p-1.5 rounded-2xl bg-white">
      <label htmlFor="hero-search" className="sr-only">
        {t('home.hero.searchLabel')}
      </label>
      <div className="flex-1 flex items-center gap-2.5 pl-3 text-muted">
        <FontAwesomeIcon icon={faMagnifyingGlass} />
        <input
          id="hero-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('home.hero.searchPlaceholder')}
          className="w-full h-11 bg-transparent text-ink outline-none placeholder:text-muted"
        />
      </div>
      <Button type="submit" variant="accent">
        {t('home.hero.searchButton')}
      </Button>
    </form>
  )
}

export default HeroSearch