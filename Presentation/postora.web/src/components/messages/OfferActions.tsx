import { useTranslation } from 'react-i18next'
import Button from '../common/Button'

type OfferActionsProps = {
  onAnswer: (status: 'accepted' | 'rejected') => void
  onCounter: () => void
}

function OfferActions({ onAnswer, onCounter }: OfferActionsProps) {
  const { t } = useTranslation()

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <Button size="sm" onClick={() => onAnswer('accepted')}>
        {t('messages.accept')}
      </Button>
      <Button size="sm" variant="secondary" onClick={() => onAnswer('rejected')}>
        {t('messages.reject')}
      </Button>
      <Button size="sm" variant="secondary" onClick={onCounter}>
        {t('messages.counterOffer')}
      </Button>
    </div>
  )
}

export default OfferActions