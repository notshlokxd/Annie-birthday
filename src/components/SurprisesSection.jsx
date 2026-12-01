import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Gift, Star, Mail, Lock, Unlock, Sparkles as SparklesIcon } from 'lucide-react'
import { GOLDEN_STARS, SECRET_ENVELOPES } from '../data/annieContent'

class GiftWebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function LuxuryGiftMesh({ opened, onClick }) {
  const rootRef = useRef()
  const lidRef = useRef()
  const openAnim = useRef(0)

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime()
    if (rootRef.current) {
      rootRef.current.rotation.y = t * 0.28
    }

    const target = opened ? 1 : 0
    openAnim.current += (target - openAnim.current) * Math.min(1, delta * 4.5)

    if (lidRef.current) {
      lidRef.current.position.y = 0.62 + openAnim.current * 0.58
      lidRef.current.position.z = -openAnim.current * 0.42
      lidRef.current.rotation.x = -openAnim.current * 0.65
    }
  })

  return (
    <>
      <ambientLight intensity={0.65} color="#F2EBDD" />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#FFF3D6" />
      <directionalLight position={[-4, 2, -4]} intensity={0.7} color="#E4BFC2" />
      <pointLight
        position={[0, 1.1, 0]}
        intensity={opened ? 3.2 : 0.9}
        color="#D6B77B"
        distance={6}
      />

      <Sparkles
        count={opened ? 70 : 28}
        scale={[4.2, 3.4, 4.2]}
        size={opened ? 3.4 : 2}
        speed={opened ? 0.9 : 0.3}
        color="#D6B77B"
      />

      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.22}>
        <group
          ref={rootRef}
          position={[0, -0.2, 0]}
          onClick={onClick}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            document.body.style.cursor = ''
          }}
        >
          {/* Midnight black gift box base */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.4, 1.1, 1.4]} />
            <meshStandardMaterial color="#151412" roughness={0.35} metalness={0.22} />
          </mesh>

          {/* Champagne gold vertical ribbons */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.18, 1.12, 1.43]} />
            <meshStandardMaterial color="#D6B77B" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1.43, 1.12, 0.18]} />
            <meshStandardMaterial color="#D6B77B" metalness={0.85} roughness={0.2} />
          </mesh>

          {/* Warm golden inner glow core when opened */}
          {opened && (
            <mesh position={[0, 0.25, 0]}>
              <sphereGeometry args={[0.38, 24, 24]} />
              <meshStandardMaterial
                color="#F6DFAC"
                emissive="#D6B77B"
                emissiveIntensity={2.5}
              />
            </mesh>
          )}

          {/* Animated Lid + Sculpted Bow */}
          <group ref={lidRef} position={[0, 0.62, 0]}>
            <mesh castShadow>
              <boxGeometry args={[1.5, 0.22, 1.5]} />
              <meshStandardMaterial color="#1B1917" roughness={0.32} metalness={0.25} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.2, 0.24, 1.52]} />
              <meshStandardMaterial color="#D6B77B" metalness={0.88} roughness={0.18} />
            </mesh>
            <mesh>
              <boxGeometry args={[1.52, 0.24, 0.2]} />
              <meshStandardMaterial color="#D6B77B" metalness={0.88} roughness={0.18} />
            </mesh>

            {/* Luxury Ribbon Bow Loops */}
            <mesh position={[-0.22, 0.22, 0]} rotation={[0, 0, 0.45]}>
              <torusGeometry args={[0.18, 0.05, 16, 32]} />
              <meshStandardMaterial color="#E6CA90" metalness={0.88} roughness={0.18} />
            </mesh>
            <mesh position={[0.22, 0.22, 0]} rotation={[0, 0, -0.45]}>
              <torusGeometry args={[0.18, 0.05, 16, 32]} />
              <meshStandardMaterial color="#E6CA90" metalness={0.88} roughness={0.18} />
            </mesh>
            <mesh position={[0, 0.18, 0]}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial color="#D6B77B" metalness={0.9} roughness={0.15} />
            </mesh>
          </group>
        </group>
      </Float>

      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  )
}

/**
 * Interactive 3D Gift Box + Golden Stars + Secret Envelopes + "ONE LAST THING..."
 */
export default function SurprisesSection() {
  const [giftOpened, setGiftOpened] = useState(false)
  const [discoveredStars, setDiscoveredStars] = useState([])
  const [activeStar, setActiveStar] = useState(null)
  const [openedEnvelopes, setOpenedEnvelopes] = useState([])
  const [lastThingOpen, setLastThingOpen] = useState(false)

  const handleOpenGift = () => {
    if (!giftOpened) {
      setGiftOpened(true)
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!reducedMotion) {
        confetti({
          particleCount: 80,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#D6B77B', '#F2EBDD', '#EAD6AE', '#E4BFC2'],
        })
      }
    }
  }

  const handleStarClick = (star) => {
    setActiveStar(star)
    setDiscoveredStars((prev) => (prev.includes(star.id) ? prev : [...prev, star.id]))
  }

  const toggleEnvelope = (id) => {
    setOpenedEnvelopes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section
      id="surprises"
      className="relative overflow-hidden bg-[#111111] px-5 py-24 text-[#F2EBDD] sm:px-8 sm:py-32"
    >
      <div className="gold-rule mx-auto mb-20 max-w-4xl" />

      <div className="mx-auto max-w-6xl space-y-24">
        {/* 1. Interactive 3D Gift Box */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6B77B]/30 bg-[#D6B77B]/10 px-4 py-1 text-[11px] uppercase tracking-[0.26em] text-[#D6B77B]">
              <Gift className="h-3.5 w-3.5" />
              <span>Curated Surprises</span>
            </span>
            <h2 className="mt-5 font-serif text-4xl font-light tracking-[0.08em] text-[#F2EBDD] sm:text-6xl">
              ONE MORE SURPRISE.
            </h2>
            <p className="mt-3 text-sm text-[#D9CBB8]">
              {giftOpened
                ? 'Unboxed. Look at you getting spoiled today.'
                : 'Click the midnight-gold gift box to unbox it.'}
            </p>
          </motion.div>

          <div className="mx-auto mt-10 max-w-3xl">
            <div className="glass-dark relative h-[320px] w-full overflow-hidden rounded-3xl shadow-luxury sm:h-[380px]">
              <GiftWebGLErrorBoundary
                fallback={
                  <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                    <Gift className="h-12 w-12 text-[#D6B77B]" />
                    <p className="mt-3 font-serif text-2xl text-[#F2EBDD]">
                      Midnight &amp; Champagne Gift Box
                    </p>
                  </div>
                }
              >
                <Canvas dpr={[1, 2]} camera={{ position: [0, 1.15, 3.85], fov: 40 }}>
                  <LuxuryGiftMesh opened={giftOpened} onClick={handleOpenGift} />
                </Canvas>
              </GiftWebGLErrorBoundary>
            </div>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={handleOpenGift}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#D6B77B] bg-gradient-to-r from-[#D6B77B] via-[#EAD6AE] to-[#C29B57] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#111111] shadow-gold transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
              >
                <Gift className="h-4 w-4" />
                <span>{giftOpened ? 'SURPRISE UNLOCKED ✨' : 'OPEN YOUR GIFT'}</span>
              </button>

              <AnimatePresence>
                {giftOpened && (
                  <motion.div
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.55 }}
                    className="glass-dark mx-auto mt-7 max-w-2xl rounded-3xl border border-[#D6B77B]/45 px-6 py-7 shadow-gold sm:px-10"
                  >
                    <p className="text-gold-gradient font-serif text-2xl font-semibold tracking-[0.06em] sm:text-3xl">
                      YOU DESERVE ALL THE HAPPINESS IN THE WORLD, ANNIE.
                    </p>
                    <p className="mt-3 text-sm text-[#E4BFC2]">
                      Not everyone gets this much special treatment, you know. 👀
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 2A. Golden Stars Constellation */}
        <div className="glass-dark rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6B77B]">
                Hidden Element I · Golden Stars
              </p>
              <h3 className="mt-1 font-serif text-3xl text-[#F2EBDD]">
                Tap the Stars for Wishes
              </h3>
            </div>
            <span className="rounded-full border border-[#D6B77B]/30 bg-[#111111]/80 px-4 py-1.5 text-xs tracking-[0.16em] text-[#D6B77B]">
              {discoveredStars.length} / {GOLDEN_STARS.length} discovered
            </span>
          </div>

          <div className="relative mt-8 h-64 overflow-hidden rounded-2xl border border-[#D6B77B]/20 bg-gradient-to-b from-[#0E0E0E] via-[#151310] to-[#111111] sm:h-72">
            {/* Faint constellation lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
            >
              <polyline
                points="16,28 34,62 52,22 70,58 84,30"
                fill="none"
                stroke="#D6B77B"
                strokeWidth="0.35"
                strokeDasharray="1.5 1.5"
              />
            </svg>

            {GOLDEN_STARS.map((star) => {
              const found = discoveredStars.includes(star.id)
              const selected = activeStar?.id === star.id
              return (
                <button
                  key={star.id}
                  type="button"
                  onClick={() => handleStarClick(star)}
                  aria-label={`Reveal ${star.label}`}
                  style={{ left: `${star.x}%`, top: `${star.y}%` }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-2.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B] ${
                    selected
                      ? 'scale-125 bg-[#D6B77B]/25 shadow-[0_0_28px_rgba(214,183,123,0.65)]'
                      : 'hover:scale-115 hover:bg-[#D6B77B]/15'
                  }`}
                >
                  <Star
                    className={`transition-colors duration-300 ${
                      star.size === 'lg' ? 'h-7 w-7' : 'h-5 w-5'
                    } ${
                      found
                        ? 'fill-[#D6B77B] text-[#EAD6AE]'
                        : 'fill-[#D6B77B]/35 text-[#D6B77B]'
                    }`}
                  />
                  <span className="mt-1 block text-[9px] uppercase tracking-[0.2em] text-[#D9CBB8]/75">
                    {star.label}
                  </span>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeStar ? (
              <motion.div
                key={activeStar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mt-5 rounded-2xl border border-[#D6B77B]/30 bg-[#111111]/85 px-6 py-4 text-center"
              >
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#D6B77B]">
                  {activeStar.label}
                </p>
                <p className="mt-1.5 font-serif text-xl italic text-[#F2EBDD]">
                  &ldquo;{activeStar.message}&rdquo;
                </p>
              </motion.div>
            ) : (
              <p className="mt-5 text-center text-xs uppercase tracking-[0.22em] text-[#D9CBB8]/65">
                Select any golden star above
              </p>
            )}
          </AnimatePresence>
        </div>

        {/* 2B. Secret Envelopes */}
        <div>
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6B77B]">
              Hidden Element II · Secret Envelopes
            </p>
            <h3 className="mt-2 font-serif text-3xl text-[#F2EBDD] sm:text-4xl">
              Little Notes You Should Probably Read
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECRET_ENVELOPES.map((env) => {
              const isOpen = openedEnvelopes.includes(env.id)
              return (
                <button
                  key={env.id}
                  type="button"
                  onClick={() => toggleEnvelope(env.id)}
                  aria-expanded={isOpen}
                  className={`group flex min-h-[190px] flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B] ${
                    isOpen
                      ? 'border-[#D6B77B] bg-[#FAF6EE] text-[#111111] shadow-gold'
                      : 'border-[#D6B77B]/25 bg-[#161513] text-[#F2EBDD] hover:-translate-y-1 hover:border-[#D6B77B]/65'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] uppercase tracking-[0.26em] ${
                        isOpen ? 'text-[#8B7048]' : 'text-[#D6B77B]'
                      }`}
                    >
                      Note {env.number}
                    </span>
                    <Mail
                      className={`h-4 w-4 ${
                        isOpen ? 'text-[#8B7048]' : 'text-[#D6B77B]/80'
                      }`}
                    />
                  </div>

                  <div className="my-4">
                    {isOpen ? (
                      <p className="font-serif text-xl italic leading-snug text-[#111111]">
                        &ldquo;{env.message}&rdquo;
                      </p>
                    ) : (
                      <p className="font-serif text-lg text-[#D9CBB8]/80">
                        Sealed envelope. Tap to peek inside.
                      </p>
                    )}
                  </div>

                  <span
                    className={`text-[10px] uppercase tracking-[0.22em] ${
                      isOpen ? 'text-[#8B7048]' : 'text-[#D9CBB8]/60 group-hover:text-[#D6B77B]'
                    }`}
                  >
                    {isOpen ? 'Tap to reseal' : env.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 2C. Hidden Message: "ONE LAST THING..." */}
        <div className="mx-auto max-w-2xl text-center">
          <button
            type="button"
            onClick={() => setLastThingOpen((prev) => !prev)}
            aria-expanded={lastThingOpen}
            className="glass-dark group w-full rounded-3xl border border-[#D6B77B]/35 p-7 transition-all duration-300 hover:border-[#D6B77B] hover:shadow-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B] sm:p-10"
          >
            <div className="flex items-center justify-center gap-2.5 text-xs uppercase tracking-[0.28em] text-[#D6B77B]">
              {lastThingOpen ? (
                <Unlock className="h-4 w-4" />
              ) : (
                <Lock className="h-4 w-4 transition-transform group-hover:scale-110" />
              )}
              <span>Hidden Message</span>
            </div>

            <h3 className="mt-3 font-serif text-3xl tracking-[0.08em] text-[#F2EBDD] sm:text-4xl">
              ONE LAST THING...
            </h3>

            <AnimatePresence>
              {lastThingOpen ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45 }}
                  className="overflow-hidden"
                >
                  <p className="mt-6 font-serif text-xl italic leading-relaxed text-[#E4BFC2] sm:text-2xl">
                    &ldquo;Some people just become a really special part of your life without
                    even realizing it. Keep being you, Annie. You&apos;re genuinely
                    amazing.&rdquo;
                  </p>
                </motion.div>
              ) : (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#D9CBB8]/70">
                  <SparklesIcon className="h-3.5 w-3.5 text-[#D6B77B]" />
                  <span>Click to reveal</span>
                </p>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </section>
  )
}
