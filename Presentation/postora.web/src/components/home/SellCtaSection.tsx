import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faTag } from '@fortawesome/free-solid-svg-icons'
import { getButtonClass } from '../../constants/buttonStyles'

function SellCtaSection() {
  const { t } = useTranslation()

  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pb-14">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 p-6 sm:p-8 rounded-[22px] bg-sand">
        <span className="w-14 h-14 shrink-0 grid place-items-center rounded-2xl bg-white text-accent text-2xl">
          <FontAwesomeIcon icon={faTag} />
        </span>
        <div className="flex-1">
          <h2 className="font-heading text-2xl font-bold tracking-[-0.5px]">{t('home.cta.title')}</h2>
          <p className="mt-1 text-sm text-muted">{t('home.cta.text')}</p>
        </div>
        <Link to="/listings/new" className={`${getButtonClass('accent', 'lg')} gap-2`}>
          <FontAwesomeIcon icon={faPlus} />
          {t('home.cta.button')}
        </Link>
      </div>
    </section>
  )
}

export default SellCtaSection