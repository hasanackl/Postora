import { useTranslation } from 'react-i18next'
import { useAuth } from '../../hooks/useAuth'
import { getInitials } from '../../utils/getInitials'
import { formatDate } from '../../utils/date'
import { ROLE_LABEL_KEYS } from '../../constants/access'
import ProfileForm from '../../components/profile/ProfileForm'
import PasswordForm from '../../components/profile/PasswordForm'

function ProfilePage() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()

  if (!user) {
    return null
  }

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('profile.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('profile.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('profile.subtitle')}</p>
      </div>

      <div className="p-5 rounded-2xl bg-mint text-primary-dark flex items-center gap-4">
        <span className="w-14 h-14 shrink-0 rounded-full bg-primary text-sand grid place-items-center font-heading text-xl font-bold">
          {getInitials(user.fullName)}
        </span>
        <div className="min-w-0">
          <p className="font-heading text-lg font-bold truncate">{user.fullName}</p>
          <p className="text-sm">
            {user.email} · {t(ROLE_LABEL_KEYS[user.role])} ·{' '}
            {t('profile.memberSince', { date: formatDate(user.createdDate, i18n.language) })}
          </p>
        </div>
      </div>

      <div className="grid xl:grid-cols-2 gap-5 items-start">
        <ProfileForm key={user.id} user={user} />
        <PasswordForm />
      </div>
    </div>
  )
}

export default ProfilePage