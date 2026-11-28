import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import EmptyState from '../../components/common/EmptyState'
import { getButtonClass } from '../../constants/buttonStyles'

function UnauthorizedPage() {
  const { t } = useTranslation()

  return (
    <div className="page-container py-12">
      <title>{`${t('unauthorized.title')} | Postora`}</title>
      <EmptyState
        icon={faLock}
        title={t('unauthorized.title')}
        text={t('unauthorized.text')}
        action={
          <Link to="/" className={getButtonClass()}>
            {t('common.backHome')}
          </Link>
        }
      />
    </div>
  )
}

export default UnauthorizedPage