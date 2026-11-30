import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import { passwordSchema } from '../../schemas/profileSchemas'
import type { PasswordFormValues } from '../../schemas/profileSchemas'
import TextInput from '../common/TextInput'
import Button from '../common/Button'

function PasswordForm() {
  const { t } = useTranslation()
  const { changePassword } = useAuth()
  const toast = useToast()

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      newPasswordConfirm: '',
    },
  })

  async function onSubmit(values: PasswordFormValues) {
    const success = await changePassword(values.currentPassword, values.newPassword)

    if (!success) {
      setError('currentPassword', { message: 'validation.wrongPassword' })
      return
    }

    reset()
    toast.success('toast.passwordChanged')
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="p-5 sm:p-6 rounded-2xl bg-white border border-line flex flex-col gap-4"
    >
      <div>
        <h2 className="font-heading text-lg font-bold">{t('profile.passwordTitle')}</h2>
        <p className="mt-1 text-sm text-muted">{t('profile.passwordText')}</p>
      </div>

      <TextInput
        label={t('profile.currentPassword')}
        type="password"
        autoComplete="current-password"
        error={errors.currentPassword?.message}
        {...register('currentPassword')}
      />
      <TextInput
        label={t('profile.newPassword')}
        type="password"
        autoComplete="new-password"
        hint={t('auth.passwordHint')}
        error={errors.newPassword?.message}
        {...register('newPassword')}
      />
      <TextInput
        label={t('profile.newPasswordConfirm')}
        type="password"
        autoComplete="new-password"
        error={errors.newPasswordConfirm?.message}
        {...register('newPasswordConfirm')}
      />

      <Button type="submit" className="self-end" disabled={isSubmitting}>
        {t('profile.changePassword')}
      </Button>
    </form>
  )
}

export default PasswordForm