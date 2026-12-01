import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Frame, Pencil, Check, Expand } from 'lucide-react'
import { MEMORY_PLACEHOLDERS } from '../data/annieContent'
import Lightbox from './Lightbox'

const STORAGE_KEY = 'for-annie-memory-captions-v1'

/**
 * Editorial reserved photo frames for "THE MEMORIES WE MADE."
 * Never fabricates photos; cleanly loads replaceable public/images/our-memory-*.webp
 * and allows inline editable captions saved locally.
 */
export default function MemoriesSection() {
  const [captions, setCaptions] = useState(() => {
    const initial = {}
    for (const item of MEMORY_PLACEHOLDERS) {
      initial[item.id] = item.defaultCaption
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        return { ...initial, ...JSON.parse(saved) }
      }
    } catch {
      // Ignore storage failures
    }
    return initial
  })

  const [editingId, setEditingId] = useState(null)
  const [draftCaption, setDraftCaption] = useState('')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(captions))
    } catch {
      // Ignore storage failures
    }
  }, [captions])

  const startEdit = (id) => {
    setEditingId(id)
    setDraftCaption(captions[id] || '')
  }

  const saveEdit = (id) => {
    const trimmed = draftCaption.trim()
    setCaptions((prev) => ({
      ...prev,
      [id]: trimmed || MEMORY_PLACEHOLDERS.find((m) => m.id === id)?.defaultCaption || '',
    }))
    setEditingId(null)
  }

  const lightboxItems = MEMORY_PLACEHOLDERS.map((item) => ({
    ...item,
    tag: item.frameLabel,
    caption: captions[item.id],
  }))

  return (
    <section
      id="our-memories"
      className="relative overflow-hidden bg-[#111111] px-5 py-24 text-[#F2EBDD] sm:px-8 sm:py-32"
    >
      <div className="gold-rule mx-auto mb-20 max-w-4xl" />

      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D6B77B]/30 bg-[#D6B77B]/10 px-4 py-1 text-[11px] uppercase tracking-[0.26em] text-[#D6B77B]">
            <Frame className="h-3.5 w-3.5" />
            <span>Almost 5 Years</span>
          </span>

          <h2 className="mt-5 font-serif text-4xl font-light tracking-[0.08em] text-[#F2EBDD] sm:text-6xl">
            THE MEMORIES WE MADE.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#D9CBB8] sm:text-base">
            Almost five years of knowing each other, countless conversations, random moments
            and memories still waiting to happen.
          </p>

          <p className="mt-4 font-serif text-xl italic text-[#E4BFC2] sm:text-2xl">
            Almost 5 years and you&apos;re still not tired of me? Impressive. 😭
          </p>
        </motion.div>

        {/* Reserved Luxury Frames */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          {MEMORY_PLACEHOLDERS.map((item, idx) => {
            const isEditing = editingId === item.id
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28, rotate: item.rotation }}
                whileInView={{ opacity: 1, y: 0, rotate: item.rotation }}
                whileHover={{ rotate: 0, y: -6 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="glass-dark group mx-auto w-full max-w-md rounded-3xl p-4 pb-6 shadow-luxury"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#D6B77B]/35 bg-[#161513] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77B]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#D6B77B]/35 bg-[#111111]/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#D6B77B] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    <span>View</span>
                  </span>
                </button>

                <div className="mt-5 px-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#D6B77B]">
                      {item.frameLabel}
                    </span>

                    {!isEditing ? (
                      <button
                        type="button"
                        onClick={() => startEdit(item.id)}
                        aria-label={`Edit caption for ${item.frameLabel}`}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D6B77B]/25 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#D9CBB8] transition-colors hover:border-[#D6B77B] hover:text-[#D6B77B]"
                      >
                        <Pencil className="h-2.5 w-2.5" />
                        <span>Edit Caption</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => saveEdit(item.id)}
                        aria-label={`Save caption for ${item.frameLabel}`}
                        className="inline-flex items-center gap-1 rounded-full bg-[#D6B77B] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#111111]"
                      >
                        <Check className="h-2.5 w-2.5" />
                        <span>Save</span>
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <textarea
                      value={draftCaption}
                      onChange={(e) => setDraftCaption(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          saveEdit(item.id)
                        }
                      }}
                      rows={2}
                      aria-label="Memory caption input"
                      className="mt-3 w-full rounded-xl border border-[#D6B77B]/45 bg-[#111111] px-3 py-2 text-sm text-[#F2EBDD] focus:outline-none focus:ring-1 focus:ring-[#D6B77B]"
                    />
                  ) : (
                    <p className="mt-3 font-serif text-xl italic text-[#F2EBDD]">
                      {captions[item.id]}
                    </p>
                  )}

                  <p className="mt-2 font-mono text-[11px] text-[#D9CBB8]/50">
                    {item.subtitle}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  )
}
