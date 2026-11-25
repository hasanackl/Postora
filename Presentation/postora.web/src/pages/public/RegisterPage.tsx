import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUserPlus } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { registerSchema } from '../../schemas/authSchemas'
import type { RegisterFormValues } from '../../schemas/authSchemas'
import TextInput from '../../components/common/TextInput'
import SelectInput from '../../components/common/SelectInput'
import Button from '../../components/common/Button'

function RegisterPage() {
  const { t } = useTranslation()
  const { register: registerUser } = useAuth()
  const { data } = useAppData()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      cityId: '',
      password: '',
      passwordConfirm: '',
    },
  })

  async function onSubmit(values: RegisterFormValues) {
    const success = await registerUser({
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      cityId: Number(values.cityId),
      password: values.password,
    })

    if (!success) {
      setError('email', { message: 'auth.emailTaken' })
      return
    }

    navigate('/', { replace: true })
  }

  return (
    <div className="px-4 py-12">
      <div className="max-w-md mx-auto bg-white border border-line rounded-2xl p-6 sm:p-8">
        <div className="w-12 h-12 rounded-xl bg-mint text-primary grid place-items-center mb-4">
          <FontAwesomeIcon icon={faUserPlus} />
        </div>
        <h1 className="font-heading text-2xl font-bold">{t('auth.registerTitle')}</h1>
        <p className="text-muted text-sm mt-1 mb-6">{t('auth.registerText')}</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <TextInput
            label={t('auth.fullName')}
            autoComplete="name"
            error={errors.fullName?.message}
            {...register('fullName')}
          />

          <TextInput
            label={t('auth.email')}
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />

          <TextInput
            label={t('auth.phone')}
            type="tel"
            autoComplete="tel"
            placeholder="05XX XXX XX XX"
            error={errors.phone?.message}
            {...register('phone')}
          />

          <SelectInput
            label={t('auth.city')}
            placeholder={t('auth.selectCity')}
            error={errors.cityId?.message}
            {...register('cityId')}
          >
            {data.cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </SelectInput>

          <TextInput
            label={t('auth.password')}
            type="password"
            autoComplete="new-password"
            hint={t('auth.passwordHint')}
            error={errors.password?.message}
            {...register('password')}
          />

          <TextInput
            label={t('auth.passwordConfirm')}
            type="password"
            autoComplete="new-password"
            error={errors.passwordConfirm?.message}
            {...register('passwordConfirm')}
          />

          <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
            {t('auth.registerButton')}
          </Button>
        </form>

        <p className="text-sm text-muted text-center mt-6">
          {t('auth.haveAccount')}{' '}
          <Link to="/login" className="text-primary font-semibold hover:underline">
            {t('auth.loginLink')}
          </Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage
