import { useTranslation } from 'react-i18next'
import Button from '../common/Button'

type OfferActionsProps = {
  isConfirm: boolean
  onAnswer: (status: 'accepted' | 'rejected') => void
  onCounter: () => void
}

function OfferActions({ isConfirm, onAnswer, onCounter }: OfferActionsProps) {
  const { t } = useTranslation()

  return (
    <div className="p-3 flex flex-col gap-2 rounded-2xl border border-line bg-white">
      <p className="text-sm font-medium">
        {t(isConfirm ? 'messages.confirmQuestion' : 'messages.answerQuestion')}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => onAnswer('accepted')}>
          {t(isConfirm ? 'messages.confirm' : 'messages.accept')}
        </Button>
        <Button size="sm" variant="secondary" onClick={() => onAnswer('rejected')}>
          {t(isConfirm ? 'messages.giveUp' : 'messages.reject')}
        </Button>
        {!isConfirm && (
          <Button size="sm" variant="secondary" onClick={onCounter}>
            {t('messages.counterOffer')}
          </Button>
        )}
      </div>
    </div>
  )
}

export default OfferActions