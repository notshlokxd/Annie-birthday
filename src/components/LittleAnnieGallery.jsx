import { useState } from 'react'
import { motion } from 'framer-motion'
import { Expand, Camera } from 'lucide-react'
import { CHILDHOOD_PHOTOS } from '../data/annieContent'
import Lightbox from './Lightbox'

/**
 * Warm ivory editorial gallery showcasing Annie's two childhood photographs
 * inside champagne-gold Polaroid frames with click-to-expand lightbox.
 */
export default function LittleAnnieGallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <section
      id="little-annie"
      className="relative overflow-hidden bg-[#F2EBDD] px-5 py-24 text-[#111111] sm:px-8 sm:py-32"
    >
      {/* Subtle warm editorial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 20%, rgba(214,183,123,0.16) 0%, transparent 50%), radial-gradient(circle at 82% 80%, rgba(228,191,194,0.18) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B7048]/30 bg-white/60 px-4 py-1 text-[11px] uppercase tracking-[0.26em] text-[#8B7048]">
            <Camera className="h-3.5 w-3.5" />
            <span>Editorial Archive</span>
          </span>

          <h2 className="mt-5 font-serif text-4xl font-semibold tracking-[0.06em] text-[#111111] sm:text-6xl">
            THE LITTLE ANNIE ARCHIVES.
          </h2>
          <p className="mt-3 font-serif text-2xl italic text-[#8B7048] sm:text-3xl">
            Some things never change.
          </p>
          <p className="mx-auto mt-4 max-w-lg text-sm text-[#4A3F32] sm:text-base">
            Already iconic since day one. Not gonna lie, you&apos;ve always been a cutie. 😭
          </p>
        </motion.div>

        {/* Polaroid Frames */}
        <div className="mt-16 grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          {CHILDHOOD_PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30, rotate: photo.rotation }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              whileHover={{ rotate: 0, y: -8, scale: 1.02 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="mx-auto w-full max-w-sm"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group block w-full rounded-2xl border border-[#D6B77B]/70 bg-[#FAF6EE] p-4 pb-7 text-left shadow-polaroid transition-shadow duration-300 hover:shadow-[0_28px_60px_-14px_rgba(17,17,17,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7048]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#D6B77B]/40 bg-[#EAE0CE]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#111111]/85 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EBDD] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-3 w-3 text-[#D6B77B]" />
                    <span>Expand</span>
                  </span>
                </div>

                <div className="mt-5 px-1">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#8B7048]">
                    <span>{photo.tag}</span>
                    <span>{photo.yearLabel}</span>
                  </div>
                  <p className="mt-2 font-script text-2xl leading-snug text-[#1E1A16]">
                    &ldquo;{photo.caption}&rdquo;
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        items={CHILDHOOD_PHOTOS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  )
}
