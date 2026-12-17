import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck, faStar } from '@fortawesome/free-solid-svg-icons'
import type { ReviewSummary, ReviewView } from '../../types/review'
import { formatRelativeDay } from '../../utils/date'
import { getInitials } from '../../utils/getInitials'
import { formatRating } from '../../utils/reviewRules'
import EmptyState from '../common/EmptyState'
import StarRating from '../common/StarRating'

const RATINGS = [5, 4, 3, 2, 1]

type ReviewsSectionProps = {
  reviews: ReviewView[]
  summary: ReviewSummary
}

function ReviewsSection({ reviews, summary }: ReviewsSectionProps) {
  const { t, i18n } = useTranslation()

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('reviews.title')}</h2>

      {summary.average === null ? (
        <EmptyState icon={faStar} title={t('reviews.emptyTitle')} text={t('reviews.emptyText')} />
      ) : (
        <div className="grid md:grid-cols-[280px_minmax(0,1fr)] items-start gap-4">
          <div className="p-6 flex flex-col items-center gap-2 rounded-2xl bg-white border border-line shadow-sm">
            <p className="font-heading text-5xl font-bold text-primary">{formatRating(summary.average, i18n.language)}</p>
            <StarRating value={summary.average} />
            <p className="text-sm text-muted">{t('reviews.count', { count: summary.count })}</p>

            <ul className="w-full mt-3 flex flex-col gap-2">
              {RATINGS.map((rating) => {
                const count = reviews.filter((review) => review.rating === rating).length

                return (
                  <li key={rating} className="flex items-center gap-2.5 text-xs text-muted">
                    <span className="w-7 flex items-center justify-between">
                      {rating}
                      <FontAwesomeIcon icon={faStar} className="text-[10px] text-amber-500" />
                    </span>
                    <span className="flex-1 h-2 rounded-full overflow-hidden bg-page">
                      <span
                        className="block h-full rounded-full bg-amber-500"
                        style={{ width: `${(count / summary.count) * 100}%` }}
                      />
                    </span>
                    <span className="w-4 text-right tabular-nums">{count}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <ul className="flex flex-col gap-3">
            {reviews.map((review) => (
              <li key={review.id} className="p-5 rounded-2xl bg-white border border-line shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 shrink-0 grid place-items-center rounded-full bg-sage text-primary-dark text-sm font-bold">
                    {getInitials(review.reviewerName)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{review.reviewerName}</p>
                    <p className="flex items-center gap-1.5 text-xs text-primary">
                      <FontAwesomeIcon icon={faCircleCheck} />
                      {t('reviews.verified')}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <StarRating value={review.rating} />
                    <span className="text-xs text-muted">{formatRelativeDay(review.createdDate, t)}</span>
                  </div>
                </div>

                {review.text && <p className="mt-3 text-sm leading-relaxed wrap-anywhere">{review.text}</p>}
                {review.listingTitle && <p className="mt-3 text-xs text-muted">{review.listingTitle}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default ReviewsSection
