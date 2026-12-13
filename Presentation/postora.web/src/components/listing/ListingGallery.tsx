import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'

type ListingGalleryProps = {
  photos: string[]
  title: string
  placeholderIcon: IconDefinition
}

const frameClass = 'p-3 rounded-[18px] border border-line bg-white'
const arrowClass =
  'absolute top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center rounded-full bg-white/90 text-ink shadow hover:bg-white'

function ListingGallery({ photos, title, placeholderIcon }: ListingGalleryProps) {
  const { t } = useTranslation()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const photoCount = photos.length

  if (photoCount === 0) {
    return (
      <div className={frameClass}>
        <div className="relative h-72 sm:h-[440px] grid place-items-center rounded-[14px] bg-mint text-primary">
          <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(circle,rgba(255,255,255,0.9)_1.5px,transparent_1.5px)] [background-size:18px_18px]" />
          <span className="relative w-36 h-36 grid place-items-center rounded-full bg-white/80 shadow-sm text-6xl">
            <FontAwesomeIcon icon={placeholderIcon} />
          </span>
        </div>
      </div>
    )
  }

  function showPrevious() {
    setSelectedIndex((current) => (current - 1 + photoCount) % photoCount)
  }

  function showNext() {
    setSelectedIndex((current) => (current + 1) % photoCount)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowLeft') showPrevious()
    if (e.key === 'ArrowRight') showNext()
  }

  return (
    <div className={`${frameClass} flex flex-col gap-3`}>
      <div
        role="region"
        aria-label={t('gallery.label')}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="relative h-72 sm:h-[440px] overflow-hidden rounded-[14px] bg-mint outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <img
          src={photos[selectedIndex]}
          alt={t('gallery.photoAlt', { title, index: selectedIndex + 1, total: photoCount })}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink/30 via-transparent to-transparent pointer-events-none" />

        {photoCount > 1 && (
          <>
            <button type="button" onClick={showPrevious} aria-label={t('gallery.previous')} className={`${arrowClass} left-3`}>
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button type="button" onClick={showNext} aria-label={t('gallery.next')} className={`${arrowClass} right-3`}>
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </>
        )}

        <span className="absolute right-3.5 bottom-3.5 px-2.5 py-1 rounded-lg bg-ink/60 backdrop-blur-sm text-white text-[13px] tabular-nums">
          {selectedIndex + 1} / {photoCount}
        </span>
      </div>

      {photoCount > 1 && (
        <div className="flex gap-2.5 p-1 overflow-x-auto">
          {photos.map((photo, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={t('gallery.showPhoto', { index: index + 1 })}
              aria-current={index === selectedIndex ? 'true' : undefined}
              className={`shrink-0 w-20 h-16 overflow-hidden rounded-xl transition ${
                index === selectedIndex ? 'ring-2 ring-primary ring-offset-2' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img src={photo} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ListingGallery