import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCar, faHouse, faHeart } from '@fortawesome/free-solid-svg-icons'

function HeroSection() {
  const { t } = useTranslation()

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