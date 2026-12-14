import { useTranslation } from 'react-i18next'

const BUYER_REPLIES = ['hello', 'stillForSale', 'lastPrice', 'bargain', 'shipping']
const SELLER_REPLIES = ['hello', 'yesForSale', 'noBargain', 'canShip', 'thanks']

type QuickRepliesProps = {
  isSeller: boolean
  onPick: (text: string) => void
}

function QuickReplies({ isSeller, onPick }: QuickRepliesProps) {
  const { t } = useTranslation()
  const replies = isSeller ? SELLER_REPLIES : BUYER_REPLIES

  return (
    <div aria-label={t('messages.quickReplies')} className="px-3 pt-3 flex gap-2 overflow-x-auto no-scrollbar bg-white border-t border-line">
      {replies.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => onPick(t(`messages.replies.${key}`))}
          className="shrink-0 px-3.5 py-1.5 rounded-full bg-mint text-sm font-medium text-primary-dark transition hover:bg-primary hover:text-white"
        >
          {t(`messages.replies.${key}`)}
        </button>
      ))}
    </div>
  )
}

export default QuickReplies