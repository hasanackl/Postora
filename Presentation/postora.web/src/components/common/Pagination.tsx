import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'

type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

const itemClass =
  'w-10 h-10 grid place-items-center rounded-lg text-sm font-medium transition-colors disabled:opacity-40 disabled:pointer-events-none'
const activeClass = 'bg-primary text-page'
const passiveClass = 'border border-line bg-white hover:border-primary'

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const { t } = useTranslation()

  if (totalPages <= 1) {
    return null
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav aria-label={t('pagination.label')} className="flex items-center justify-center gap-1.5 pt-2">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label={t('pagination.previous')}
        className={`${itemClass} ${passiveClass}`}
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-label={t('pagination.page', { page })}
          aria-current={page === currentPage ? 'page' : undefined}
          className={`${itemClass} ${page === currentPage ? activeClass : passiveClass}`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label={t('pagination.next')}
        className={`${itemClass} ${passiveClass}`}
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
    </nav>
  )
}

export default Pagination
