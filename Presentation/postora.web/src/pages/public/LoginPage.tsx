import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRightToBracket } from '@fortawesome/free-solid-svg-icons'
import { ROLE_HOME_PATH } from '../../constants/access'
import type { User } from '../../types/user'
import LoginForm from '../../components/auth/LoginForm'

function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from

  function handleSuccess(user: User) {
    navigate(from ?? ROLE_HOME_PATH[user.role], { replace: true })
  }

  return (
    <div className="px-4 py-12">
      <div className="max-w-md mx-auto bg-white border border-line rounded-2xl p-6 sm:p-8">
        <div className="w-12 h-12 rounded-xl bg-mint text-primary grid place-items-center mb-4">
          <FontAwesomeIcon icon={faRightToBracket} />
        </div>
        <h1 className="font-heading text-2xl font-bold">{t('auth.loginTitle')}</h1>
        <p className="text-muted text-sm mt-1 mb-6">{t('auth.loginText')}</p>

        <LoginForm onSuccess={handleSuccess} />

        <div className="mt-6 p-3 rounded-lg bg-mint text-xs text-primary-dark">
          <p className="font-semibold mb-1">{t('auth.demoAccounts')}</p>
          <p>user@postora.com / 123456</p>
          <p>admin@postora.com / 123456</p>
        </div>

        <p className="text-sm text-muted text-center mt-6">
          {t('auth.noAccount')}{' '}
          <Link to="/register" className="text-primary font-semibold hover:underline">
            {t('auth.registerLink')}
          </Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage
