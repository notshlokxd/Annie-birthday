import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import FloatingParticles from './FloatingParticles'

/**
 * Full-screen midnight-black cinematic introduction.
 * Reveals copy in staged beats and triggers music + main experience on click.
 */
export default function CinematicIntro({ visible, onEnter }) {
  const [exiting, setExiting] = useState(false)

  const handleEnter = () => {
    if (exiting) return
    setExiting(true)
    onEnter()
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          aria-label="Cinematic introduction"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.04 : 1 }}
          exit={{ opacity: 0, transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] } }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#111111] px-6 text-center"
        >
          {/* Ambient radial champagne spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(214, 183, 123, 0.16) 0%, rgba(17, 17, 17, 0.92) 55%, #111111 100%)',
            }}
          />

          <FloatingParticles count={58} bright className="pointer-events-none absolute inset-0" />

          {/* Subtle luxury framing lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-3xl border border-[#D6B77B]/15 sm:inset-8"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6B77B]/30 bg-[#D6B77B]/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.28em] text-[#D6B77B]"
            >
              <Sparkles className="h-3 w-3" />
              <span>Private Digital Edition</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="font-sans text-xs font-medium uppercase tracking-[0.38em] text-[#D9CBB8] sm:text-sm"
            >
              THIS ONE IS FOR YOU.
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26, letterSpacing: '0.32em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.14em' }}
              transition={{ duration: 1.1, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="text-gold-gradient mt-4 font-serif text-5xl font-semibold tracking-[0.14em] sm:text-7xl md:text-8xl"
            >
              ANSHIKA.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.55 }}
              className="mx-auto mt-6 max-w-lg font-serif text-xl italic text-[#F2EBDD]/85 sm:text-2xl"
            >
              Someone&apos;s getting a little too much special treatment today... 👀
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.0 }}
              className="mt-10"
            >
              <button
                type="button"
                onClick={handleEnter}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#D6B77B] bg-gradient-to-r from-[#D6B77B] via-[#E8D2A4] to-[#C6A261] px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#111111] shadow-[0_0_40px_rgba(214,183,123,0.3)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_55px_rgba(214,183,123,0.55)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EBDD]"
              >
                <span>ENTER YOUR EXPERIENCE</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
