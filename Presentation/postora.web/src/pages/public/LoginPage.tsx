import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRightToBracket } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { loginSchema } from '../../schemas/authSchemas'
import type { LoginFormValues } from '../../schemas/authSchemas'
import TextInput from '../../components/common/TextInput'
import Button from '../../components/common/Button'
import FieldError from '../../components/common/FieldError'

function LoginPage() {
  const { t } = useTranslation()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/'

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  async function onSubmit(values: LoginFormValues) {
    const success = await login(values.email, values.password)

    if (!success) {
      setError('root', { message: 'auth.loginError' })
      return
    }

    navigate(from, { replace: true })
  }

  return (
    <div className="px-4 py-12">
      <div className="max-w-md mx-auto bg-white border border-line rounded-2xl p-6 sm:p-8">
        <div className="w-12 h-12 rounded-xl bg-mint text-primary grid place-items-center mb-4">
          <FontAwesomeIcon icon={faRightToBracket} />
        </div>
        <h1 className="font-heading text-2xl font-bold">{t('auth.loginTitle')}</h1>
        <p className="text-muted text-sm mt-1 mb-6">{t('auth.loginText')}</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <TextInput
            label={t('auth.email')}
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />

          <TextInput
            label={t('auth.password')}
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />

          <FieldError messageKey={errors.root?.message} />

          <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
            {t('auth.loginButton')}
          </Button>
        </form>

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