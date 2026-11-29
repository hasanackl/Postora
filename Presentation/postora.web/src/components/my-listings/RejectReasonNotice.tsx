import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleExclamation } from '@fortawesome/free-solid-svg-icons'

type RejectReasonNoticeProps = {
  reason: string
}

function RejectReasonNotice({ reason }: RejectReasonNoticeProps) {
  const { t } = useTranslation()

  return (
    <p className="flex items-start gap-2 p-3 rounded-xl bg-accent/10 text-sm text-accent">
      <FontAwesomeIcon icon={faCircleExclamation} className="mt-0.5" />
      <span>
        <strong>{t('myListings.rejectReason')}</strong> {reason}
      </span>
    </p>
  )
}

export default RejectReasonNotice