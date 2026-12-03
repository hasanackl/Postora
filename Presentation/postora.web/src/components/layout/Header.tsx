import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faPlus, faRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import { faHeart, faUser, faBell, faComments } from '@fortawesome/free-regular-svg-icons'
import { useAuth } from '../../hooks/useAuth'
import HeaderSearch from './HeaderSearch'
import { useCan } from '../../hooks/useCan'
import { ROLE_LABEL_KEYS } from '../../constants/access'
import { useAppData } from '../../hooks/useAppData'
import { selectUnreadNotificationCount } from '../../store/selectors'
import { selectUnreadMessageCount } from '../../store/conversationSelectors'

type HeaderProps = {
  onMenuClick: () => void
}

const langActive = 'bg-primary text-white'
const langPassive = 'text-muted'

function Header({ onMenuClick }: HeaderProps) {
  const { t, i18n } = useTranslation()
  const { user, logout } = useAuth()
  const isTr = i18n.language === 'tr'
  const [searchParams] = useSearchParams()
  const currentQuery = searchParams.get('q') ?? ''
  const can = useCan()
  const { data } = useAppData()
  const showNotifications = user !== null && can('userPanel:access')
  const unreadCount = user ? selectUnreadNotificationCount(data, user.id) : 0
  const unreadMessageCount = user ? selectUnreadMessageCount(data, user.id) : 0

  return (
    <header className="bg-white border-b border-line">
      <div className="page-container py-3 lg:py-4 flex flex-wrap items-center gap-3 lg:gap-4">

        <button
          onClick={onMenuClick}
          aria-label={t('header.openMenu')}
          className="relative order-1 w-11 h-11 flex items-center justify-center rounded-xl border border-line text-lg text-primary-dark"
        >
          <FontAwesomeIcon icon={faBars} />
          {unreadMessageCount > 0 && (
            <span aria-hidden="true" className="sm:hidden absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent" />
          )}
        </button>

        <Link to="/" className="order-2 flex items-center gap-2.5">
          <span className="w-[38px] h-[38px] flex items-center justify-center rounded-[11px] bg-primary text-sand font-heading text-[22px] font-bold outline-2 outline-dashed outline-primary outline-offset-3">
            p
          </span>
          <span className="hidden min-[360px]:inline font-heading text-2xl font-bold text-primary-dark">postora</span>
        </Link>

        <HeaderSearch key={currentQuery} initialQuery={currentQuery} />

        <nav className="order-3 lg:order-4 ml-auto lg:ml-0 flex items-center gap-2">
          <div className="hidden md:flex p-[3px] rounded-full border border-line">
            <button
              onClick={() => i18n.changeLanguage('tr')}
              className={`px-3 py-1.5 rounded-full text-[13px] font-medium ${isTr ? langActive : langPassive}`}
            >
              TR
            </button>
            <button
              onClick={() => i18n.changeLanguage('en')}
              className={`px-3 py-1.5 rounded-full text-[13px] font-medium ${isTr ? langPassive : langActive}`}
            >
              EN
            </button>
          </div>

          {showNotifications && (
            <Link
              to="/messages"
              aria-label={t('header.messages', { count: unreadMessageCount })}
              className="relative w-11 h-11 hidden sm:flex items-center justify-center rounded-xl text-lg text-primary-dark"
            >
              <FontAwesomeIcon icon={faComments} />
              {unreadMessageCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white text-[11px] font-bold grid place-items-center"
                >
                  {unreadMessageCount > 9 ? '9+' : unreadMessageCount}
                </span>
              )}
            </Link>
          )}

          {showNotifications && (
            <Link
              to="/notifications"
              aria-label={t('header.notifications', { count: unreadCount })}
              className="relative w-11 h-11 flex items-center justify-center rounded-xl text-lg text-primary-dark"
            >
              <FontAwesomeIcon icon={faBell} />
              {unreadCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white text-[11px] font-bold grid place-items-center"
                >
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </Link>
          )}

          {(!user || can('favorite:manage')) && (
            <Link
              to="/favorites"
              aria-label={t('header.favorites')}
              className="w-11 h-11 hidden sm:flex items-center justify-center rounded-xl text-lg text-primary-dark"
            >
              <FontAwesomeIcon icon={faHeart} />
            </Link>
          )}

          {user ? (
            <>
              <div className="hidden lg:flex flex-col items-end leading-tight">
                <span className="font-medium">{user.fullName}</span>
                <span className="text-xs text-muted">{t(ROLE_LABEL_KEYS[user.role])}</span>
              </div>              
              <button
                type="button"
                onClick={logout}
                aria-label={t('header.logout')}
                title={t('header.logout')}
                className={`w-11 h-11 ${showNotifications ? 'hidden sm:flex' : 'flex'} items-center justify-center rounded-xl border border-line text-lg text-primary-dark`}
              >
                <FontAwesomeIcon icon={faRightFromBracket} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              aria-label={t('header.login')}
              className="h-11 w-11 sm:w-auto sm:px-[18px] inline-flex items-center justify-center gap-2 rounded-xl border border-line font-medium"
            >
              <FontAwesomeIcon icon={faUser} className="sm:hidden text-lg text-primary-dark" />
              <span className="hidden sm:inline">{t('header.login')}</span>
            </Link>
          )}

          {(!user || can('listing:create')) && (
            <Link
              to="/my-listings/new"
              aria-label={t('header.postListing')}
              className="h-11 px-3 sm:px-[18px] inline-flex items-center gap-2 rounded-xl bg-accent text-white font-medium"
            >
              <FontAwesomeIcon icon={faPlus} />
              <span className="hidden sm:inline">{t('header.postListing')}</span>
            </Link>
          )}
        </nav>

      </div>
    </header>
  )
}

export default Header