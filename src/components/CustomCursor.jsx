import { useEffect, useRef, useState } from 'react'

/**
 * Luxury champagne-gold custom cursor with a crisp center dot and trailing ring.
 * Automatically disabled on touch devices and reduced-motion setups.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const evaluate = () => {
      const isTouch = 'ontouchstart' in window && !finePointerQuery.matches
      const active = finePointerQuery.matches && !reducedMotionQuery.matches && !isTouch
      setEnabled(active)
      if (active) {
        document.documentElement.classList.add('has-custom-cursor')
      } else {
        document.documentElement.classList.remove('has-custom-cursor')
      }
    }

    evaluate()
    finePointerQuery.addEventListener('change', evaluate)
    reducedMotionQuery.addEventListener('change', evaluate)
    return () => {
      finePointerQuery.removeEventListener('change', evaluate)
      reducedMotionQuery.removeEventListener('change', evaluate)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let rafId = null

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      const target = e.target
      const interactive = target?.closest?.(
        'a, button, [role="button"], input, textarea, [data-cursor="expand"]'
      )
      setExpanded(Boolean(interactive))
    }

    const onMouseDown = () => setPressed(true)
    const onMouseUp = () => setPressed(false)
    const onMouseLeave = () => setVisible(false)
    const onMouseEnter = () => setVisible(true)

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = window.requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)
    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing luxury ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 rounded-full border transition-[width,height,border-color,background-color,box-shadow] duration-200 ease-out"
        style={{
          width: expanded ? '52px' : pressed ? '28px' : '36px',
          height: expanded ? '52px' : pressed ? '28px' : '36px',
          borderColor: expanded ? 'rgba(214, 183, 123, 0.92)' : 'rgba(214, 183, 123, 0.55)',
          backgroundColor: expanded ? 'rgba(214, 183, 123, 0.08)' : 'transparent',
          boxShadow: expanded
            ? '0 0 26px rgba(214, 183, 123, 0.35)'
            : '0 0 14px rgba(214, 183, 123, 0.16)',
        }}
      />

      {/* Precision center dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 rounded-full bg-[#D6B77B] transition-[width,height] duration-150"
        style={{
          width: pressed ? '5px' : '6px',
          height: pressed ? '5px' : '6px',
          boxShadow: '0 0 12px rgba(214, 183, 123, 0.85)',
        }}
      />
    </div>
  )
}
