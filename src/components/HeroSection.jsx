import { motion } from 'framer-motion'
import { ChevronDown, Sparkles } from 'lucide-react'

/**
 * Editorial #home landing section revealed immediately after the cinematic intro.
 */
export default function HeroSection({ entered }) {
  const scrollToBirthday = () => {
    const el = document.getElementById('birthday')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#111111] px-6 pt-24 pb-16"
    >
      {/* Subtle 3D-inspired golden halo & architectural rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="h-[340px] w-[340px] rounded-full border border-[#D6B77B]/15 sm:h-[520px] sm:w-[520px]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          className="absolute h-[260px] w-[260px] rounded-full border border-dashed border-[#D6B77B]/20 sm:h-[400px] sm:w-[400px]"
        />
        <div
          className="absolute h-[420px] w-[420px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(214,183,123,0.14) 0%, rgba(228,191,194,0.05) 45%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D6B77B]/30 bg-[#1A1815]/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#D6B77B]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>16 January · Chapter XVII</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.95, delay: 0.25 }}
          className="font-serif text-5xl font-light tracking-[0.12em] text-[#F2EBDD] sm:text-7xl md:text-8xl"
        >
          FOR{' '}
          <span className="text-gold-gradient font-semibold italic">ANNIE.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#D9CBB8] sm:text-base"
        >
          A custom-built birthday digital keepsake for Anshika — because an ordinary
          &ldquo;hbd&rdquo; text was never going to cut it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.85, delay: 0.65 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={scrollToBirthday}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D6B77B]/60 bg-[#D6B77B]/10 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[#D6B77B] transition-all duration-300 hover:bg-[#D6B77B] hover:text-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B]"
          >
            <span>Begin the Celebration</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
