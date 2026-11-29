import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'

type StepIndicatorProps = {
  stepKeys: string[]
  currentIndex: number
}

function StepIndicator({ stepKeys, currentIndex }: StepIndicatorProps) {
  const { t } = useTranslation()

  return (
    <ol className="grid grid-cols-4 gap-2">
      {stepKeys.map((key, index) => {
        const isDone = index < currentIndex
        const isCurrent = index === currentIndex

        return (
          <li key={key} aria-current={isCurrent ? 'step' : undefined} className="flex flex-col gap-2">
            <span className={`h-1.5 rounded-full ${index <= currentIndex ? 'bg-primary' : 'bg-line'}`} />
            <span className={`text-xs sm:text-sm font-medium ${isCurrent ? 'text-primary-dark' : 'text-muted'}`}>
              {isDone && <FontAwesomeIcon icon={faCheck} className="mr-1.5 text-primary" />}
              {t(key)}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export default StepIndicator
