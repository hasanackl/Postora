import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faCircleCheck,
  faCircleExclamation,
  faCircleInfo,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'
import type { Toast, ToastType } from '../../types/toast'

type ToastContainerProps = {
  toasts: Toast[]
  onDismiss: (id: number) => void
}

const TOAST_STYLES: Record<ToastType, { icon: IconDefinition; iconClass: string; borderClass: string }> = {
  success: { icon: faCircleCheck, iconClass: 'text-primary', borderClass: 'border-l-primary' },
  error: { icon: faCircleExclamation, iconClass: 'text-danger', borderClass: 'border-l-danger' },
  info: { icon: faCircleInfo, iconClass: 'text-muted', borderClass: 'border-l-muted' },
}

function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  const { t } = useTranslation()

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed z-[60] bottom-4 left-4 right-4 sm:left-auto sm:w-96 flex flex-col gap-2 pointer-events-none"
    >
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type]

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 p-3.5 rounded-xl bg-white border border-line border-l-4 ${style.borderClass} shadow-lg animate-toast-in motion-reduce:animate-none`}
          >
            <FontAwesomeIcon icon={style.icon} className={`text-lg ${style.iconClass}`} />
            <p className="flex-1 text-sm font-medium">{t(toast.messageKey)}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label={t('toast.close')}
              className="w-8 h-8 shrink-0 grid place-items-center rounded-lg text-muted hover:bg-page"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default ToastContainer
