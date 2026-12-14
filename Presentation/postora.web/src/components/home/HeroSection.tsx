import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCar, faHouse, faHeart, faMagnifyingGlass, faArrowTrendUp } from '@fortawesome/free-solid-svg-icons'

const POPULAR_SEARCHES = ['iPhone', 'MacBook', 'PlayStation', 'Golf', '2+1']

function HeroSection() {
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
    <section className="relative isolate overflow-hidden bg-linear-to-br from-primary-dark via-primary to-[#17795c] text-page">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(circle,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div aria-hidden="true" className="absolute -top-24 -right-16 -z-10 w-80 h-80 rounded-full bg-accent/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-32 left-1/4 -z-10 w-96 h-96 rounded-full bg-peach/20 blur-3xl" />

      <div className="page-container py-8 lg:py-12 flex items-center gap-10">
        <div className="flex-1 min-w-0 flex flex-col gap-4">
          <span className="animate-fade-up self-start px-3 py-1.5 rounded-full border border-dashed border-peach text-peach text-[13px] font-medium uppercase tracking-[1.2px]">
            {t('home.hero.badge')}
          </span>
          <h1 className="animate-fade-up [animation-delay:120ms] font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.05] tracking-[-1px] text-balance">
            {t('home.hero.title')}
          </h1>
          <p className="animate-fade-up [animation-delay:240ms] max-w-[520px] text-base lg:text-lg leading-relaxed text-sage">
            {t('home.hero.text')}
          </p>
          <form
            onSubmit={handleSubmit}
            role="search"
            className="animate-fade-up [animation-delay:360ms] max-w-[560px] mt-2 p-1.5 hidden sm:flex items-center rounded-2xl bg-white shadow-xl shadow-primary-dark/30"
          >
            <label htmlFor="hero-search" className="sr-only">
              {t('header.searchLabel')}
            </label>
            <FontAwesomeIcon icon={faMagnifyingGlass} className="ml-3 text-muted" />
            <input
              id="hero-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('header.searchPlaceholder')}
              className="flex-1 min-w-0 h-12 px-3 text-ink outline-none"
            />
            <button
              type="submit"
              className="h-12 px-5 sm:px-7 rounded-xl bg-accent text-white font-semibold transition hover:brightness-110"
            >
              {t('header.search')}
            </button>
          </form>

          <div className="animate-fade-up [animation-delay:480ms] flex flex-wrap items-center gap-2 text-sm">
            <span className="flex items-center gap-1.5 text-sage">
              <FontAwesomeIcon icon={faArrowTrendUp} />
              {t('home.hero.popular')}
            </span>
            {POPULAR_SEARCHES.map((term) => (
              <Link
                key={term}
                to={`/listings?q=${encodeURIComponent(term)}`}
                className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white transition hover:bg-white hover:text-primary"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="hidden lg:block relative w-[400px] shrink-0 h-60">
          <div className="absolute left-[4%] top-6 w-[58%] -rotate-5">
            <div className="animate-float p-2.5 rounded-[18px] bg-white text-ink shadow-xl">
              <div className="h-[110px] flex items-center justify-center rounded-xl bg-orange-100 text-orange-600 text-4xl">
                <FontAwesomeIcon icon={faCar} />
              </div>
              <p className="px-1 pt-2 font-medium">Renault Clio 1.0 TCe</p>
              <p className="px-1 font-heading text-lg font-bold text-primary">685.000 TL</p>
            </div>
          </div>

          <div className="absolute right-[2%] top-0 w-[46%] rotate-4">
            <div className="animate-float [animation-delay:-2s] p-2.5 rounded-[18px] bg-white text-ink shadow-xl">
              <div className="h-[90px] flex items-center justify-center rounded-xl bg-sky-100 text-sky-700 text-[34px]">
                <FontAwesomeIcon icon={faHouse} />
              </div>
              <p className="px-1 pt-2 text-sm font-medium">{t('home.hero.sampleFlat')}</p>
              <p className="px-1 font-heading text-base font-bold text-primary">17.500 TL</p>
            </div>
          </div>

          <div className="absolute right-[10%] bottom-0 -rotate-2">
            <div className="animate-float [animation-delay:-4s] px-4 py-2.5 flex items-center gap-2.5 rounded-[14px] bg-accent text-white text-sm font-medium shadow-lg">
              <FontAwesomeIcon icon={faHeart} />
              {t('home.hero.favorited')}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection