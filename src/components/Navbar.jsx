import { useEffect, useState } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_ITEMS } from '../data/annieContent'

/**
 * Minimal luxury editorial navigation bar with active section tracking
 * and responsive mobile drawer.
 */
export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#D6B77B]/20 bg-[#111111]/85 py-3 backdrop-blur-xl shadow-lg shadow-black/25'
          : 'bg-gradient-to-b from-[#111111]/80 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('home')
          }}
          className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D6B77B]/40 bg-[#D6B77B]/10 text-[#D6B77B] transition-transform duration-300 group-hover:rotate-12">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="font-serif text-lg tracking-[0.26em] text-[#F2EBDD] transition-colors group-hover:text-[#D6B77B]">
            FOR ANNIE.
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(item.id)
                }}
                className={`relative rounded-full px-3.5 py-1.5 text-xs uppercase tracking-[0.18em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B] ${
                  isActive
                    ? 'text-[#D6B77B]'
                    : 'text-[#D9CBB8]/80 hover:text-[#F2EBDD]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute inset-x-3 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#D6B77B] to-transparent"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B77B]/35 bg-[#111111]/70 text-[#F2EBDD] transition-colors hover:border-[#D6B77B] hover:text-[#D6B77B] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-[#D6B77B]/15 bg-[#111111]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(item.id)
                    }}
                    className={`rounded-xl px-4 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors ${
                      isActive
                        ? 'bg-[#D6B77B]/15 text-[#D6B77B]'
                        : 'text-[#D9CBB8] hover:bg-white/5 hover:text-[#F2EBDD]'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
