import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MailOpen, Sparkles, FastForward, RotateCcw } from 'lucide-react'
import {
  EXACT_LETTER_TEXT,
  LETTER_SIGNATURE_LEAD,
  LETTER_SIGNATURE_NAME,
} from '../data/annieContent'
import FloatingParticles from './FloatingParticles'

/**
 * Interactive luxury digital envelope & typewriter letter reveal.
 * Preserves the exact spelling, emojis, and Hinglish personality of the message.
 */
export default function DigitalLetter() {
  const [opened, setOpened] = useState(false)
  const [charIndex, setCharIndex] = useState(0)
  const [showFull, setShowFull] = useState(false)

  // Split by Unicode code points so multi-byte emojis are never sliced in half
  const codePoints = useMemo(() => Array.from(EXACT_LETTER_TEXT), [])

  useEffect(() => {
    if (!opened || showFull) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setShowFull(true)
      setCharIndex(codePoints.length)
      return
    }

    if (charIndex >= codePoints.length) {
      setShowFull(true)
      return
    }

    const timeout = window.setTimeout(() => {
      setCharIndex((prev) => Math.min(codePoints.length, prev + 2))
    }, 24)

    return () => window.clearTimeout(timeout)
  }, [opened, charIndex, showFull, codePoints.length])

  const displayedText = showFull
    ? EXACT_LETTER_TEXT
    : codePoints.slice(0, charIndex).join('')

  const handleOpenEnvelope = () => {
    if (!opened) {
      setOpened(true)
      setCharIndex(0)
      setShowFull(false)
    }
  }

  const handleSkip = () => {
    setShowFull(true)
    setCharIndex(codePoints.length)
  }

  const handleReset = () => {
    setOpened(false)
    setShowFull(false)
    setCharIndex(0)
  }

  return (
    <section
      id="my-letter"
      className="relative overflow-hidden bg-[#F2EBDD] px-5 py-24 text-[#111111] sm:px-8 sm:py-32"
    >
      <FloatingParticles
        count={24}
        className="pointer-events-none absolute inset-0 opacity-70"
      />

      {/* Subtle blush & champagne background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(228,191,194,0.22) 0%, rgba(214,183,123,0.1) 45%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B7048]/30 bg-white/70 px-4 py-1 text-[11px] uppercase tracking-[0.26em] text-[#8B7048]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Sealed For You</span>
          </span>
          <h2 className="mt-5 font-serif text-4xl font-semibold tracking-[0.06em] text-[#111111] sm:text-6xl">
            MY LETTER TO ANNIE.
          </h2>
          <p className="mt-3 text-sm text-[#4A3F32] sm:text-base">
            {opened
              ? 'Read slowly. Yes, I meant every word.'
              : 'Tap the wax-sealed envelope to open your letter.'}
          </p>
        </motion.div>

        <div className="mt-14">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -16 }}
                transition={{ duration: 0.45 }}
                className="mx-auto max-w-lg"
              >
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  aria-label="Open birthday letter envelope"
                  className="group relative block w-full overflow-hidden rounded-3xl border border-[#D6B77B]/70 bg-gradient-to-br from-[#FAF6EE] via-[#F2EBDD] to-[#E6D7BE] p-10 text-center shadow-polaroid transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-15px_rgba(17,17,17,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7048] sm:p-14"
                >
                  {/* Envelope flap lines */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 220"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 0 L200 128 L400 0"
                      fill="none"
                      stroke="#B39153"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M0 220 L150 96 M400 220 L250 96"
                      fill="none"
                      stroke="#B39153"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Champagne gold wax seal */}
                  <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#EAD6AE] bg-gradient-to-br from-[#D6B77B] to-[#9E7B43] text-[#111111] shadow-[0_8px_28px_rgba(179,145,83,0.45)] transition-transform duration-300 group-hover:scale-110">
                    <span className="font-serif text-3xl font-semibold italic">A</span>
                  </div>

                  <p className="relative z-10 mt-6 font-serif text-2xl font-medium text-[#111111] sm:text-3xl">
                    For Anshika
                  </p>
                  <p className="relative z-10 mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#8B7048]">
                    <MailOpen className="h-3.5 w-3.5" />
                    <span>Click to Break Seal</span>
                  </p>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 42, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-2xl rounded-3xl border border-[#D6B77B]/65 bg-[#FAF6EE] p-7 shadow-luxury sm:p-12"
              >
                {/* Decorative inner gold border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-2xl border border-[#D6B77B]/25 sm:inset-5"
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6B77B]/30 pb-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[#8B7048]">
                        16 January 2027 · Private Note
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#111111]">
                        Dear Annie,
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      {!showFull && (
                        <button
                          type="button"
                          onClick={handleSkip}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D6B77B]/45 bg-white/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#8B7048] transition-colors hover:bg-[#D6B77B] hover:text-[#111111]"
                        >
                          <FastForward className="h-3 w-3" />
                          <span>Reveal All</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleReset}
                        aria-label="Fold envelope back up"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#8B7048]/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#6B5A46] transition-colors hover:border-[#8B7048] hover:text-[#111111]"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Fold</span>
                      </button>
                    </div>
                  </div>

                  {/* Exact verbatim birthday letter */}
                  <div className="mt-7 min-h-[190px]">
                    <p className="font-serif text-xl leading-[1.85] text-[#1E1A16] sm:text-2xl">
                      {displayedText}
                      {!showFull && (
                        <span
                          aria-hidden="true"
                          className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-[#D6B77B] align-middle"
                        />
                      )}
                    </p>
                  </div>

                  {/* Signature reveal once text finishes */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: showFull ? 1 : 0,
                      y: showFull ? 0 : 10,
                    }}
                    transition={{ duration: 0.6 }}
                    className="mt-8 border-t border-[#D6B77B]/30 pt-6 text-right"
                  >
                    <p className="font-serif text-lg italic text-[#6B5A46]">
                      {LETTER_SIGNATURE_LEAD}
                    </p>
                    <p className="mt-1 font-script text-3xl text-[#8B7048]">
                      {LETTER_SIGNATURE_NAME}
                    </p>
                  </motion.div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
