import { useEffect, useRef } from 'react'

/**
 * Ambient floating champagne-gold particles rendered on a lightweight canvas.
 */
export default function FloatingParticles({
  count = 46,
  className = 'fixed inset-0 z-10 pointer-events-none',
  bright = false,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = (canvas.width = canvas.offsetWidth || window.innerWidth)
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight)

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.9 + 0.6,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.35 + 0.08),
      alpha: Math.random() * 0.55 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }))

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth
      height = canvas.height = canvas.offsetHeight || window.innerHeight
    }

    window.addEventListener('resize', onResize)

    let rafId = null
    let frame = 0

    const draw = () => {
      frame += 1
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx + Math.sin(frame * 0.008 + p.phase) * 0.12
          p.y += p.vy
          if (p.y < -10) {
            p.y = height + 10
            p.x = Math.random() * width
          }
          if (p.x < -10) p.x = width + 10
          if (p.x > width + 10) p.x = -10
        }

        const twinkle = 0.65 + 0.35 * Math.sin(frame * 0.03 + p.phase)
        const opacity = Math.min(1, p.alpha * twinkle * (bright ? 1.25 : 0.85))

        ctx.beginPath()
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4)
        grad.addColorStop(0, `rgba(245, 224, 179, ${opacity})`)
        grad.addColorStop(0.5, `rgba(214, 183, 123, ${opacity * 0.5})`)
        grad.addColorStop(1, 'rgba(214, 183, 123, 0)')
        ctx.fillStyle = grad
        ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      window.removeEventListener('resize', onResize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [count, bright])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
