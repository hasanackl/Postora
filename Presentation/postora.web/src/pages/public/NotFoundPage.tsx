import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { faSignsPost } from '@fortawesome/free-solid-svg-icons'
import EmptyState from '../../components/common/EmptyState'
import { getButtonClass } from '../../constants/buttonStyles'

function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <div className="page-container py-12">
      <EmptyState
        icon={faSignsPost}
        title={t('notFound.title')}
        text={t('notFound.text')}
        action={
          <Link to="/" className={getButtonClass()}>
            {t('common.backHome')}
          </Link>
        }
      />
    </div>
  )
}

export default NotFoundPage