import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { LETTER_SIGNATURE_NAME } from '../data/annieContent'

/**
 * Signature ivory-blush-gold finale featuring an adorable animated fluffy cat
 * holding a fresh floral bouquet.
 */
export default function CatFinaleSection() {
  const [petCount, setPetCount] = useState(0)

  return (
    <footer
      id="final-note"
      className="relative overflow-hidden bg-[#F2EBDD] px-5 py-24 text-[#111111] sm:px-8 sm:py-32"
    >
      {/* Subtle blush & champagne luxury halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(228,191,194,0.34) 0%, rgba(214,183,123,0.14) 45%, transparent 74%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B7048]/30 bg-white/75 px-4 py-1 text-[11px] uppercase tracking-[0.26em] text-[#8B7048]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Final Note</span>
          </span>

          <h2 className="mt-5 font-serif text-4xl font-semibold tracking-[0.06em] text-[#111111] sm:text-6xl">
            A LITTLE SOMETHING FOR YOU.
          </h2>
        </motion.div>

        {/* Adorable Animated Fluffy Cat Holding a Bouquet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="relative mx-auto mt-10 max-w-sm"
        >
          <button
            type="button"
            onClick={() => setPetCount((c) => c + 1)}
            aria-label="Send a pat to the cat holding flowers"
            className="group relative mx-auto block w-full rounded-[2rem] border border-[#D6B77B]/55 bg-[#FAF6EE]/90 p-6 shadow-polaroid transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7048]"
          >
            {/* Floating reaction badge when tapped */}
            <AnimatePresence>
              {petCount > 0 && (
                <motion.div
                  key={petCount}
                  initial={{ opacity: 0, y: 8, scale: 0.85 }}
                  animate={{ opacity: 1, y: -6, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-6 top-5 inline-flex items-center gap-1 rounded-full border border-[#C9969B]/50 bg-[#E4BFC2]/35 px-3 py-1 text-xs font-medium text-[#6B3E44]"
                >
                  <Heart className="h-3 w-3 fill-[#C9969B] text-[#C9969B]" />
                  <span>purr... 🌷</span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.svg
              viewBox="0 0 360 360"
              className="mx-auto h-72 w-72 sm:h-80 sm:w-80"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <defs>
                <radialGradient id="catFur" cx="50%" cy="42%" r="55%">
                  <stop offset="0%" stopColor="#FFFDF8" />
                  <stop offset="68%" stopColor="#F5EBDC" />
                  <stop offset="100%" stopColor="#E6D5BE" />
                </radialGradient>
                <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EAD6AE" />
                  <stop offset="50%" stopColor="#D6B77B" />
                  <stop offset="100%" stopColor="#B39153" />
                </linearGradient>
                <linearGradient id="bouquetWrap" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FAF6EE" />
                  <stop offset="100%" stopColor="#E2D2BA" />
                </linearGradient>
              </defs>

              {/* Soft ambient floor shadow */}
              <ellipse cx="180" cy="330" rx="108" ry="16" fill="#C9B496" opacity="0.35" />

              {/* Fluffy curled tail */}
              <motion.path
                d="M250 286 Q306 278 302 232 Q298 206 274 218 Q260 226 266 248 Q268 262 246 270"
                fill="url(#catFur)"
                stroke="#DFCEB5"
                strokeWidth="2"
                animate={{ rotate: [0, 3, 0, -2, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ originX: '248px', originY: '278px' }}
              />

              {/* Fluffy Cat Body */}
              <ellipse
                cx="180"
                cy="252"
                rx="78"
                ry="72"
                fill="url(#catFur)"
                stroke="#DFCEB5"
                strokeWidth="2"
              />

              {/* Left & Right Ears */}
              <path
                d="M112 128 Q94 64 148 92 Z"
                fill="url(#catFur)"
                stroke="#DFCEB5"
                strokeWidth="2"
              />
              <path d="M117 120 Q107 79 140 97 Z" fill="#F2CFD2" />
              <path
                d="M248 128 Q266 64 212 92 Z"
                fill="url(#catFur)"
                stroke="#DFCEB5"
                strokeWidth="2"
              />
              <path d="M243 120 Q253 79 220 97 Z" fill="#F2CFD2" />

              {/* Fluffy cheeks & head */}
              <ellipse
                cx="180"
                cy="146"
                rx="74"
                ry="62"
                fill="url(#catFur)"
                stroke="#DFCEB5"
                strokeWidth="2"
              />
              {/* Forehead fluff tuft */}
              <path
                d="M166 86 Q175 72 180 86 Q187 72 194 87"
                fill="url(#catFur)"
                stroke="#DFCEB5"
                strokeWidth="1.5"
              />

              {/* Cute expressive blinking eyes */}
              <motion.g
                animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  times: [0, 0.88, 0.92, 0.96, 1],
                }}
                style={{ originY: '142px' }}
              >
                <circle cx="150" cy="142" r="10.5" fill="#2A2018" />
                <circle cx="146.5" cy="138" r="3.6" fill="#FFFFFF" />
                <circle cx="153.5" cy="145.5" r="1.6" fill="#FFFFFF" />

                <circle cx="210" cy="142" r="10.5" fill="#2A2018" />
                <circle cx="206.5" cy="138" r="3.6" fill="#FFFFFF" />
                <circle cx="213.5" cy="145.5" r="1.6" fill="#FFFFFF" />
              </motion.g>

              {/* Rosy blush cheeks */}
              <ellipse cx="132" cy="158" rx="12" ry="6.5" fill="#E4BFC2" opacity="0.65" />
              <ellipse cx="228" cy="158" rx="12" ry="6.5" fill="#E4BFC2" opacity="0.65" />

              {/* Pink nose & gentle ":3" mouth */}
              <path d="M175 154 Q180 150 185 154 L180 160 Z" fill="#D9989E" />
              <path
                d="M169 164 Q175 170 180 163 Q185 170 191 164"
                fill="none"
                stroke="#5E4C3E"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {/* Delicate whiskers */}
              <g stroke="#B8A38C" strokeWidth="1.4" strokeLinecap="round" opacity="0.8">
                <line x1="118" y1="150" x2="90" y2="144" />
                <line x1="116" y1="158" x2="88" y2="160" />
                <line x1="242" y1="150" x2="270" y2="144" />
                <line x1="244" y1="158" x2="272" y2="160" />
              </g>

              {/* Champagne-gold & blush neck ribbon */}
              <path
                d="M132 198 Q180 215 228 198 Q226 209 180 223 Q134 209 132 198 Z"
                fill="url(#goldRibbon)"
              />
              <path d="M180 213 L156 202 L160 222 Z" fill="#E4BFC2" stroke="#C9969B" strokeWidth="1" />
              <path d="M180 213 L204 202 L200 222 Z" fill="#E4BFC2" stroke="#C9969B" strokeWidth="1" />
              <circle cx="180" cy="213" r="6" fill="#D6B77B" stroke="#B39153" strokeWidth="1" />

              {/* Bouquet of Flowers Held in Paws */}
              <g>
                {/* Eucalyptus / foliage leaves */}
                <ellipse cx="142" cy="236" rx="16" ry="9" transform="rotate(-32 142 236)" fill="#8CA382" />
                <ellipse cx="218" cy="236" rx="16" ry="9" transform="rotate(32 218 236)" fill="#8CA382" />
                <ellipse cx="180" cy="218" rx="12" ry="18" fill="#7D9674" />

                {/* Luxury Ivory Paper Wrap */}
                <path
                  d="M142 246 L218 246 L192 312 L168 312 Z"
                  fill="url(#bouquetWrap)"
                  stroke="#D6B77B"
                  strokeWidth="1.6"
                />
                {/* Gold ribbon tie on bouquet */}
                <rect x="166" y="276" width="28" height="7" rx="3.5" fill="url(#goldRibbon)" />

                {/* Blush Tulips & Champagne Roses */}
                {/* Center tulip */}
                <path
                  d="M167 240 Q167 216 180 214 Q193 216 193 240 Q180 248 167 240 Z"
                  fill="#E49AA3"
                />
                <path d="M174 220 Q180 212 186 220" fill="none" stroke="#F8D8DC" strokeWidth="2" />

                {/* Left blush-ivory bloom */}
                <circle cx="154" cy="242" r="14" fill="#F2C8CE" />
                <circle cx="154" cy="242" r="7" fill="#DE9AA3" />

                {/* Right champagne bloom */}
                <circle cx="206" cy="242" r="14" fill="#EAD6AE" />
                <circle cx="206" cy="242" r="7" fill="#D6B77B" />

                {/* Tiny baby's-breath pearls */}
                <circle cx="166" cy="228" r="3.5" fill="#FFFDF8" />
                <circle cx="195" cy="228" r="3.5" fill="#FFFDF8" />
                <circle cx="180" cy="246" r="3.5" fill="#FFFDF8" />
              </g>

              {/* Cute Fluffy Paws holding the bouquet */}
              <ellipse
                cx="148"
                cy="272"
                rx="19"
                ry="14"
                transform="rotate(18 148 272)"
                fill="url(#catFur)"
                stroke="#DFCEB5"
                strokeWidth="2"
              />
              <ellipse
                cx="212"
                cy="272"
                rx="19"
                ry="14"
                transform="rotate(-18 212 272)"
                fill="url(#catFur)"
                stroke="#DFCEB5"
                strokeWidth="2"
              />
            </motion.svg>

            <span className="mt-1 inline-block text-[10px] uppercase tracking-[0.24em] text-[#8B7048]/80">
              Tap the cat to say hi
            </span>
          </button>
        </motion.div>

        {/* Required Ending Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mt-10 space-y-4"
        >
          <p className="font-serif text-2xl italic text-[#8B7048] sm:text-3xl">
            A bouquet for someone who deserves a little extra attention. 🌷
          </p>

          <p className="text-base text-[#4A3F32] sm:text-lg">
            Stay awesome, Annie. Keep smiling and never change.
          </p>

          <p className="pt-4 font-serif text-3xl font-semibold tracking-[0.1em] text-[#111111] sm:text-5xl">
            HAPPY BIRTHDAY ONCE AGAIN.
          </p>

          <div className="mx-auto my-6 h-px w-32 bg-gradient-to-r from-transparent via-[#D6B77B] to-transparent" />

          <p className="font-script text-3xl text-[#8B7048]">
            {LETTER_SIGNATURE_NAME}
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
