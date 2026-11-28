import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../../hooks/useAuth'
import { loginSchema } from '../../schemas/authSchemas'
import type { LoginFormValues } from '../../schemas/authSchemas'
import { LOGIN_ERROR_KEYS } from '../../constants/loginErrors'
import type { Permission } from '../../types/permission'
import type { User } from '../../types/user'
import TextInput from '../common/TextInput'
import Button from '../common/Button'
import FieldError from '../common/FieldError'
import { useToast } from '../../hooks/useToast'

type LoginFormProps = {
  requiredPermission?: Permission
  onSuccess: (user: User) => void
}

function LoginForm({ requiredPermission, onSuccess }: LoginFormProps) {
  const { t } = useTranslation()
  const { login } = useAuth()
  const toast = useToast()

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
    const result = await login(values.email, values.password, requiredPermission)

    if (!result.ok) {
      setError('root', { message: LOGIN_ERROR_KEYS[result.reason] })
      return
    }

    toast.success('toast.loggedIn')
    onSuccess(result.user)
  }

  return (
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
  )
}

export default LoginForm
