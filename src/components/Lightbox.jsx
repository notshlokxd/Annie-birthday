import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Accessible luxury lightbox modal with keyboard navigation (Escape, Left, Right).
 */
export default function Lightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
  const current = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length)
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, activeIndex, items.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title || current.alt || 'Gallery image preview'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/92 p-4 backdrop-blur-xl sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl border border-[#D6B77B]/35 bg-[#FAF6EE] p-4 pb-6 text-[#111111] shadow-luxury sm:p-6"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/15 bg-[#111111] text-[#F2EBDD] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative overflow-hidden rounded-2xl border border-[#D6B77B]/40 bg-[#EFE4D0]">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 px-2">
              <div>
                {current.tag && (
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#8B7048]">
                    {current.tag}
                  </p>
                )}
                <p className="mt-1 font-serif text-xl text-[#111111] sm:text-2xl">
                  {current.caption}
                </p>
              </div>

              {items.length > 1 && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous photograph"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8B7048]/30 bg-white/80 text-[#111111] transition-colors hover:border-[#D6B77B] hover:bg-[#D6B77B]/20"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next photograph"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8B7048]/30 bg-white/80 text-[#111111] transition-colors hover:border-[#D6B77B] hover:bg-[#D6B77B]/20"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
