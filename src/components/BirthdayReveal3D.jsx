import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Sparkles } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Sparkles as SparklesIcon, RotateCcw, Calendar } from 'lucide-react'
import { getBirthdayCountdownState, padTwo } from '../utils/dateUtils'

/**
 * Error boundary so WebGL-less environments fall back gracefully without crashing.
 */
class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function Candle({ position, index, blownOut }) {
  const flameRef = useRef()
  const glowRef = useRef()
  const smokeRef = useRef()
  const extinguishProgress = useRef(0)

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime() + index * 0.73

    if (blownOut) {
      extinguishProgress.current = Math.min(1, extinguishProgress.current + delta * 1.9)
    } else {
      extinguishProgress.current = Math.max(0, extinguishProgress.current - delta * 2.5)
    }

    const litFactor = Math.max(0, 1 - extinguishProgress.current)

    if (flameRef.current) {
      const flicker = 1 + Math.sin(t * 14) * 0.08 + Math.cos(t * 23) * 0.06
      flameRef.current.scale.set(
        litFactor * flicker,
        litFactor * (1.15 + Math.sin(t * 11) * 0.1),
        litFactor * flicker
      )
      flameRef.current.rotation.z = Math.sin(t * 8.5) * 0.1
      flameRef.current.visible = litFactor > 0.03
    }

    if (glowRef.current) {
      glowRef.current.scale.setScalar(litFactor * (1 + Math.sin(t * 10) * 0.1))
      glowRef.current.visible = litFactor > 0.03
    }

    if (smokeRef.current) {
      const showSmoke = blownOut && extinguishProgress.current > 0.25
      smokeRef.current.visible = showSmoke
      if (showSmoke) {
        const rise = (t * 0.35) % 0.45
        smokeRef.current.position.y = 0.28 + rise
        smokeRef.current.position.x = Math.sin(t * 3.5) * 0.025
        smokeRef.current.material.opacity = Math.max(0, 0.34 - rise * 0.75)
      }
    }
  })

  return (
    <group position={position}>
      {/* Wax cylinder */}
      <mesh position={[0, 0.11, 0]} castShadow>
        <cylinderGeometry args={[0.024, 0.026, 0.22, 16]} />
        <meshStandardMaterial
          color={index % 2 === 0 ? '#FAF6EE' : '#EAD6AE'}
          roughness={0.35}
          metalness={0.15}
        />
      </mesh>
      {/* Champagne gold collar */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.029, 0.029, 0.025, 16]} />
        <meshStandardMaterial color="#D6B77B" roughness={0.25} metalness={0.8} />
      </mesh>
      {/* Wick */}
      <mesh position={[0, 0.23, 0]}>
        <cylinderGeometry args={[0.004, 0.004, 0.03, 8]} />
        <meshStandardMaterial color="#1f1b18" />
      </mesh>
      {/* Teardrop flame */}
      <mesh ref={flameRef} position={[0, 0.28, 0]}>
        <coneGeometry args={[0.024, 0.075, 12]} />
        <meshStandardMaterial
          color="#FFE39E"
          emissive="#FFAD42"
          emissiveIntensity={2.8}
          roughness={0.15}
        />
      </mesh>
      {/* Warm outer flame halo */}
      <mesh ref={glowRef} position={[0, 0.275, 0]}>
        <sphereGeometry args={[0.038, 12, 12]} />
        <meshBasicMaterial color="#FFD07B" transparent opacity={0.28} />
      </mesh>
      {/* Gentle rising smoke wisp after blowing out */}
      <mesh ref={smokeRef} position={[0, 0.3, 0]} visible={false}>
        <sphereGeometry args={[0.024, 10, 10]} />
        <meshBasicMaterial color="#D9CBB8" transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

function LuxuryCakeScene({ blownOut }) {
  const cakeGroupRef = useRef()

  // Arrange exactly 17 candles: 11 outer ring + 6 inner ring
  const candlePositions = useMemo(() => {
    const positions = []
    for (let i = 0; i < 11; i++) {
      const angle = (i / 11) * Math.PI * 2
      positions.push([Math.cos(angle) * 0.64, 1.06, Math.sin(angle) * 0.64])
    }
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + 0.25
      positions.push([Math.cos(angle) * 0.32, 1.06, Math.sin(angle) * 0.32])
    }
    return positions
  }, [])

  const bottomPearls = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2
      return [Math.cos(a) * 1.42, -0.45, Math.sin(a) * 1.42]
    })
  }, [])

  const midPearls = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2
      return [Math.cos(a) * 1.12, 0.11, Math.sin(a) * 1.12]
    })
  }, [])

  useFrame(({ clock }) => {
    if (cakeGroupRef.current) {
      cakeGroupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.25) * 0.22
    }
  })

  return (
    <>
      <ambientLight intensity={0.65} color="#F2EBDD" />
      <directionalLight position={[4, 6, 4]} intensity={1.55} color="#FFF4DC" castShadow />
      <directionalLight position={[-4, 3, -3]} intensity={0.65} color="#E4BFC2" />
      {!blownOut && (
        <pointLight
          position={[0, 1.65, 0]}
          intensity={2.4}
          distance={6}
          color="#FFB957"
        />
      )}

      <Sparkles
        count={48}
        scale={[5.2, 3.6, 5.2]}
        size={2.4}
        speed={0.35}
        color="#D6B77B"
      />

      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.18}>
        <group ref={cakeGroupRef} position={[0, -0.35, 0]}>
          {/* Pedestal base */}
          <mesh position={[0, -0.78, 0]}>
            <cylinderGeometry args={[0.92, 1.05, 0.14, 48]} />
            <meshStandardMaterial color="#B39153" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.63, 0]}>
            <cylinderGeometry args={[0.24, 0.34, 0.22, 32]} />
            <meshStandardMaterial color="#D6B77B" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.5, 0]} receiveShadow>
            <cylinderGeometry args={[1.62, 1.56, 0.08, 64]} />
            <meshStandardMaterial color="#D6B77B" metalness={0.88} roughness={0.18} />
          </mesh>

          {/* Bottom Tier: Midnight Velvet */}
          <mesh position={[0, -0.18, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.38, 1.4, 0.58, 64]} />
            <meshStandardMaterial color="#1B1917" roughness={0.48} metalness={0.12} />
          </mesh>
          {/* Gold ribbon trim on bottom tier */}
          <mesh position={[0, -0.43, 0]}>
            <cylinderGeometry args={[1.395, 1.405, 0.055, 64]} />
            <meshStandardMaterial color="#D6B77B" metalness={0.85} roughness={0.22} />
          </mesh>

          {/* Middle Tier: Warm Ivory Cream */}
          <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.08, 1.1, 0.56, 64]} />
            <meshStandardMaterial color="#F2EBDD" roughness={0.55} metalness={0.06} />
          </mesh>
          <mesh position={[0, 0.13, 0]}>
            <cylinderGeometry args={[1.095, 1.105, 0.045, 64]} />
            <meshStandardMaterial color="#D6B77B" metalness={0.82} roughness={0.24} />
          </mesh>

          {/* Top Tier: Satin Champagne Ivory */}
          <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.8, 0.82, 0.42, 64]} />
            <meshStandardMaterial color="#EBDDC3" roughness={0.42} metalness={0.15} />
          </mesh>
          {/* Top champagne frosting ring */}
          <mesh position={[0, 1.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.77, 0.032, 16, 64]} />
            <meshStandardMaterial color="#D6B77B" metalness={0.75} roughness={0.25} />
          </mesh>

          {/* Gold pearls */}
          {bottomPearls.map((pos, idx) => (
            <mesh key={`bp-${idx}`} position={pos}>
              <sphereGeometry args={[0.032, 12, 12]} />
              <meshStandardMaterial color="#E6CA90" metalness={0.82} roughness={0.2} />
            </mesh>
          ))}
          {midPearls.map((pos, idx) => (
            <mesh key={`mp-${idx}`} position={pos}>
              <sphereGeometry args={[0.028, 12, 12]} />
              <meshStandardMaterial color="#D6B77B" metalness={0.82} roughness={0.2} />
            </mesh>
          ))}

          {/* 17 Individual Birthday Candles */}
          {candlePositions.map((pos, idx) => (
            <Candle key={`candle-${idx}`} position={pos} index={idx} blownOut={blownOut} />
          ))}
        </group>
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.15}
      />
    </>
  )
}

export default function BirthdayReveal3D() {
  const [blownOut, setBlownOut] = useState(false)
  const [wishRevealed, setWishRevealed] = useState(false)
  const [countdown, setCountdown] = useState(() => getBirthdayCountdownState(new Date()))

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getBirthdayCountdownState(new Date()))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [])

  const triggerMakeAWish = () => {
    setBlownOut(true)
    setWishRevealed(true)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reducedMotion) {
      const colors = ['#D6B77B', '#F2EBDD', '#EAD6AE', '#E4BFC2', '#B39153']
      confetti({
        particleCount: 95,
        spread: 85,
        origin: { y: 0.58 },
        colors,
      })
      window.setTimeout(() => {
        confetti({
          particleCount: 55,
          angle: 60,
          spread: 60,
          origin: { x: 0.15, y: 0.65 },
          colors,
        })
        confetti({
          particleCount: 55,
          angle: 120,
          spread: 60,
          origin: { x: 0.85, y: 0.65 },
          colors,
        })
      }, 240)
    }
  }

  const relightCandles = () => {
    setBlownOut(false)
    setWishRevealed(false)
  }

  const timeUnits = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hours', value: padTwo(countdown.hours) },
    { label: 'Minutes', value: padTwo(countdown.minutes) },
    { label: 'Seconds', value: padTwo(countdown.seconds) },
  ]

  return (
    <section
      id="birthday"
      className="relative overflow-hidden bg-[#111111] px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="gold-rule mx-auto mb-20 max-w-4xl" />

      <div className="mx-auto max-w-6xl">
        {/* Heading Block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.34em] text-[#D6B77B]">
            The Main Celebration · 17 Candles
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light tracking-[0.08em] text-[#F2EBDD] sm:text-6xl md:text-7xl">
            HAPPY 17TH BIRTHDAY
          </h2>
          <p className="text-gold-gradient mt-1 font-serif text-5xl font-semibold italic tracking-[0.12em] sm:text-7xl md:text-8xl">
            ANNIE.
          </p>
          <p className="mx-auto mt-5 max-w-lg text-sm text-[#D9CBB8] sm:text-base">
            17 already? Damn, someone&apos;s growing up too fast. 😭
          </p>
        </motion.div>

        {/* 3D Birthday Cake Stage */}
        <div className="relative mx-auto mt-10 max-w-3xl">
          <div className="glass-dark relative h-[360px] w-full overflow-hidden rounded-3xl shadow-luxury sm:h-[440px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(214,183,123,0.16) 0%, rgba(17,17,17,0.4) 60%, rgba(17,17,17,0.9) 100%)',
              }}
            />
            <WebGLErrorBoundary
              fallback={
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <SparklesIcon className="h-10 w-10 text-[#D6B77B]" />
                  <p className="mt-4 font-serif text-2xl text-[#F2EBDD]">
                    17 Champagne Candles Lit For You
                  </p>
                  <p className="mt-2 text-xs text-[#D9CBB8]">
                    Interactive 3D view ready on WebGL browsers
                  </p>
                </div>
              }
            >
              <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [0, 1.35, 4.15], fov: 40 }}
              >
                <LuxuryCakeScene blownOut={blownOut} />
              </Canvas>
            </WebGLErrorBoundary>

            <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#D6B77B]/20 bg-[#111111]/70 px-3.5 py-1 text-[10px] uppercase tracking-[0.22em] text-[#D9CBB8]/80 backdrop-blur-md">
              Drag to admire · 17 candles
            </span>
          </div>

          {/* Make A Wish CTA + Revealed Wish */}
          <div className="mt-8 flex flex-col items-center text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={triggerMakeAWish}
                disabled={blownOut}
                className={`inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EBDD] ${
                  blownOut
                    ? 'cursor-default border border-[#D6B77B]/40 bg-[#D6B77B]/15 text-[#D6B77B]'
                    : 'bg-gradient-to-r from-[#D6B77B] via-[#EAD6AE] to-[#C29B57] text-[#111111] shadow-[0_0_35px_rgba(214,183,123,0.35)] hover:scale-[1.03] active:scale-[0.98]'
                }`}
              >
                <SparklesIcon className="h-4 w-4" />
                <span>{blownOut ? 'WISH SENT TO THE UNIVERSE ✨' : 'MAKE A WISH.'}</span>
              </button>

              {blownOut && (
                <button
                  type="button"
                  onClick={relightCandles}
                  aria-label="Relight all 17 candles"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D6B77B]/35 bg-transparent px-5 py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#D9CBB8] transition-colors hover:border-[#D6B77B] hover:text-[#D6B77B]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Relight Candles</span>
                </button>
              )}
            </div>

            <AnimatePresence>
              {wishRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.55 }}
                  className="glass-dark mt-6 max-w-xl rounded-2xl border border-[#D6B77B]/35 px-6 py-5 shadow-gold"
                >
                  <p className="font-serif text-xl italic text-[#F2EBDD] sm:text-2xl">
                    &ldquo;May every quiet wish you made just now turn out even better than you
                    imagined.&rdquo;
                  </p>
                  <p className="mt-2 text-xs text-[#E4BFC2]">
                    Also, legally speaking, you have to tell me if it doesn&apos;t work so I can
                    fix it. 🧿✨
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Minimal Luxury Countdown to 16 January 2027 */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-24 max-w-4xl rounded-3xl border border-[#D6B77B]/20 bg-[#161513]/85 p-6 text-center shadow-luxury backdrop-blur-xl sm:p-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D6B77B]/25 bg-[#D6B77B]/10 px-4 py-1 text-[11px] uppercase tracking-[0.25em] text-[#D6B77B]">
            <Calendar className="h-3.5 w-3.5" />
            <span>16 January 2010 → 16 January 2027</span>
          </div>

          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#D9CBB8]/85">
            Current Age: <span className="text-[#F2EBDD]">{countdown.currentAge}</span> ·
            Celebrating Chapter{' '}
            <span className="text-[#D6B77B]">{countdown.turningAge}</span>
          </p>

          {countdown.status === 'birthday' && (
            <div className="mt-7 py-4">
              <p className="text-gold-gradient font-serif text-3xl font-semibold tracking-[0.08em] sm:text-5xl">
                IT&apos;S FINALLY YOUR DAY, ANNIEEE!
              </p>
              <p className="mt-3 text-sm text-[#D9CBB8]">
                Happy 17th Birthday! Go have the best day ever. 💗✨
              </p>
            </div>
          )}

          {countdown.status === 'completed' && (
            <div className="mt-7 py-4">
              <p className="text-gold-gradient font-serif text-3xl font-semibold tracking-[0.08em] sm:text-5xl">
                CHAPTER 17 · CELEBRATION COMPLETE ✨
              </p>
              <p className="mt-3 text-sm text-[#D9CBB8]">
                16 January 2027 came and went, and you&apos;re still effortlessly iconic.
              </p>
            </div>
          )}

          {countdown.status === 'upcoming' && (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
              {timeUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="group relative overflow-hidden rounded-2xl border border-[#D6B77B]/25 bg-[#111111]/90 px-4 py-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B77B]/60"
                >
                  <div className="text-gold-gradient font-serif text-4xl font-semibold tabular-nums sm:text-5xl">
                    {unit.value}
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.28em] text-[#D9CBB8]/75">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
