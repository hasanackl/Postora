import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import type { AuditLogView } from '../../types/auditLog'
import { AUDIT_ACTION_STYLES } from '../../constants/auditActions'
import { formatDateTime } from '../../utils/date'

type AuditLogItemProps = {
  log: AuditLogView
}

function AuditLogItem({ log }: AuditLogItemProps) {
  const { t, i18n } = useTranslation()
  const style = AUDIT_ACTION_STYLES[log.action]
  const targetLabel = t(`auditLog.targets.${log.targetType}`, { id: log.targetId })

  return (
    <li className="flex items-start gap-3.5 p-4">
      <span className={`w-10 h-10 shrink-0 rounded-xl grid place-items-center ${style.className}`}>
        <FontAwesomeIcon icon={style.icon} />
      </span>

      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-x-4 gap-y-0.5">
          <p className="font-medium">
            {t(`auditLog.actions.${log.action}`, { actor: log.actorName || t('auditLog.unknownUser') })}
          </p>
          <time dateTime={log.createdDate} className="shrink-0 text-xs text-muted tabular-nums sm:pt-1">
            {formatDateTime(log.createdDate, i18n.language)}
          </time>
        </div>

        {log.targetLink ? (
          <Link
            to={log.targetLink}
            className="self-start flex items-center gap-2 text-sm text-primary hover:underline"
          >
            {targetLabel} · {log.targetName}
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </Link>
        ) : (
          <p className="text-sm text-muted">
            {targetLabel} · {t('auditLog.deleted')}
          </p>
        )}

        {log.note && <p className="text-sm text-muted italic">"{log.note}"</p>}
      </div>
    </li>
  )
}

export default AuditLogItem