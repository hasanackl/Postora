import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUserShield } from '@fortawesome/free-solid-svg-icons'
import { ROLE_HOME_PATH } from '../../constants/access'
import LoginForm from '../../components/auth/LoginForm'

function AdminLoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from

  function handleSuccess() {
    navigate(from ?? ROLE_HOME_PATH.admin, { replace: true })
  }

  return (
    <div className="px-4 py-12">
      <div className="max-w-md mx-auto bg-white border-2 border-primary rounded-2xl p-6 sm:p-8">
        <div className="w-12 h-12 rounded-xl bg-primary text-sand grid place-items-center mb-4">
          <FontAwesomeIcon icon={faUserShield} />
        </div>
        <h1 className="font-heading text-2xl font-bold">{t('auth.adminLoginTitle')}</h1>
        <p className="text-muted text-sm mt-1 mb-6">{t('auth.adminLoginText')}</p>

        <LoginForm requiredPermission="adminPanel:access" onSuccess={handleSuccess} />

        <div className="mt-6 p-3 rounded-lg bg-mint text-xs text-primary-dark">
          <p className="font-semibold mb-1">{t('auth.demoAccounts')}</p>
          <p>admin@postora.com / 123456</p>
        </div>

        <p className="text-sm text-muted text-center mt-6">
          <Link to="/login" className="text-primary font-semibold hover:underline">
            {t('auth.userLoginLink')}
          </Link>
        </p>
      </div>
    </div>
  )
}

export default AdminLoginPage
