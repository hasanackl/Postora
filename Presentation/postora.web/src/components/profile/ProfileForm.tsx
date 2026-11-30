import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../../hooks/useAuth'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { profileSchema } from '../../schemas/profileSchemas'
import type { ProfileFormValues } from '../../schemas/profileSchemas'
import type { User } from '../../types/user'
import TextInput from '../common/TextInput'
import SelectInput from '../common/SelectInput'
import Button from '../common/Button'

type ProfileFormProps = {
  user: User
}

function ProfileForm({ user }: ProfileFormProps) {
  const { t } = useTranslation()
  const { data } = useAppData()
  const { updateProfile } = useAuth()
  const toast = useToast()

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      cityId: String(user.cityId),
    },
  })

  async function onSubmit(values: ProfileFormValues) {
    const success = await updateProfile({
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      cityId: Number(values.cityId),
    })

    if (!success) {
      setError('email', { message: 'auth.emailTaken' })
      return
    }

    reset(values)
    toast.success('toast.profileUpdated')
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="p-5 sm:p-6 rounded-2xl bg-white border border-line flex flex-col gap-4"
    >
      <h2 className="font-heading text-lg font-bold">{t('profile.infoTitle')}</h2>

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

      <Button type="submit" className="self-end" disabled={!isDirty || isSubmitting}>
        {t('profile.save')}
      </Button>
    </form>
  )
}

export default ProfileForm