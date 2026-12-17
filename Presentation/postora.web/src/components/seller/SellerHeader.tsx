import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBolt, faCalendarDays, faClock, faHandshake, faLocationDot, faStar, faTag } from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import type { SellerProfile } from '../../types/seller'
import { getInitials } from '../../utils/getInitials'
import { formatRating } from '../../utils/reviewRules'
import { getButtonClass } from '../../constants/buttonStyles'
import Badge from '../common/Badge'

const FAST_REPLY_HOURS = 6

type SellerStatProps = {
  icon: IconDefinition
  label: string
  value: string
}

function SellerStat({ icon, label, value }: SellerStatProps) {
  return (
    <div className="p-3.5 flex items-center gap-3 rounded-2xl bg-page">
      <span className="w-10 h-10 shrink-0 grid place-items-center rounded-xl bg-white text-primary shadow-sm">
        <FontAwesomeIcon icon={icon} />
      </span>
      <div className="min-w-0 flex flex-col-reverse">
        <dt className="text-xs text-muted">{label}</dt>
        <dd className="font-heading text-lg font-bold leading-tight">{value}</dd>
      </div>
    </div>
  )
}

type SellerHeaderProps = {
  seller: SellerProfile
  isOwn: boolean
}

function SellerHeader({ seller, isOwn }: SellerHeaderProps) {
  const { t, i18n } = useTranslation()
  const { replyHours, reviewSummary } = seller
  const isFast = replyHours !== null && replyHours <= FAST_REPLY_HOURS

  function getReplyText() {
    if (replyHours === null) return t('seller.noReplyData')
    if (replyHours < 24) return t('seller.hours', { count: replyHours })
    return t('seller.days', { count: Math.round(replyHours / 24) })
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
      <div className="relative isolate overflow-hidden h-28 sm:h-36 bg-linear-to-br from-primary-dark via-primary to-[#17795c]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(circle,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <div aria-hidden="true" className="absolute -top-20 -right-10 -z-10 w-64 h-64 rounded-full bg-accent/40 blur-3xl" />
      </div>

      <div className="relative px-5 sm:px-7 pb-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
          <span className="-mt-12 w-24 h-24 shrink-0 grid place-items-center rounded-3xl bg-sand text-primary-dark font-heading text-3xl font-bold ring-4 ring-white shadow-lg">
            {getInitials(seller.fullName)}
          </span>

          <div className="flex-1 min-w-[200px] sm:pt-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h1 className="font-heading text-[28px] font-bold leading-tight tracking-[-0.5px]">{seller.fullName}</h1>
              {isFast && (
                <Badge tone="sand" icon={faBolt}>
                  {t('seller.fastReply')}
                </Badge>
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
              {reviewSummary.average !== null && (
                <p className="flex items-center gap-1.5">
                  <FontAwesomeIcon icon={faStar} className="text-amber-500" />
                  <strong className="text-ink">{formatRating(reviewSummary.average, i18n.language)}</strong>
                  {t('reviews.count', { count: reviewSummary.count })}
                </p>
              )}
              <p className="flex items-center gap-1.5">
                <FontAwesomeIcon icon={faLocationDot} className="text-xs" />
                {seller.cityName}
              </p>
            </div>
          </div>

          {isOwn && (
            <Link to="/my-listings" className={getButtonClass('secondary')}>
              {t('seller.manage')}
            </Link>
          )}
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <SellerStat icon={faTag} label={t('seller.activeListings')} value={String(seller.listings.length)} />
          <SellerStat icon={faHandshake} label={t('seller.sold')} value={String(seller.soldCount)} />
          <SellerStat icon={faClock} label={t('seller.replyTime')} value={getReplyText()} />
          <SellerStat icon={faCalendarDays} label={t('seller.memberSince')} value={String(seller.memberSince)} />
        </dl>
      </div>
    </section>
  )
}

export default SellerHeader
