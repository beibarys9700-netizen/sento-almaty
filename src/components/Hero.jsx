import { useEffect, useState } from 'react'
import { BRAND } from '../brand.config'

const SLIDES = [
  { src: '/sento/hero-3.jpg', pos: 'object-[78%_20%] md:object-[center_20%]' },
  { src: '/sento/hero-4.jpg', pos: 'object-center' },
  { src: '/sento/hero-1.jpg', pos: 'object-[68%_20%] md:object-[center_20%]' },
  { src: '/sento/hero-2.jpg', pos: 'object-center' },
]

export default function Hero({ lang, openSize, openCatalog }) {
  const [idx, setIdx] = useState(0)
  const h = BRAND.hero
  const badges = BRAND.guarantees[lang].slice(0, 3)

  useEffect(() => {
    const timer = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 6000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setIdx((i) => (i + 1) % SLIDES.length)

  return (
    <section className="relative w-full h-[calc(100vh-32px)] min-h-[600px] overflow-hidden bg-[#EAE5DF] select-none">
      {SLIDES.map(({ src, pos }, i) => (
        <img
          key={src}
          src={src}
          alt={`${BRAND.name} — ${h.title[lang]} (${i + 1})`}
          className={`absolute inset-0 w-full h-full object-cover ${pos} transition-opacity duration-700 ${
            idx === i ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15 pointer-events-none" />

      <button
        onClick={prev}
        aria-label="Предыдущий слайд"
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-black/25 hover:bg-black/55 text-white flex items-center justify-center transition"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button
        onClick={next}
        aria-label="Следующий слайд"
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-black/25 hover:bg-black/55 text-white flex items-center justify-center transition"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 18l6-6-6-6" /></svg>
      </button>

      <div className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 text-center z-20 w-full max-w-4xl px-4">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-white/90 mb-2">{h.eyebrow[lang]}</p>
        <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.12]">
          {h.title[lang]}
        </h1>
        <p className="mt-3 text-xs sm:text-sm md:text-base text-white/90 max-w-2xl mx-auto leading-relaxed">
          {h.subtitle[lang]}
        </p>

        {/* Плашки преимуществ */}
        <div className="mt-4 hidden sm:flex flex-wrap justify-center gap-2">
          {badges.map((b) => (
            <span
              key={b.title}
              className="px-3 py-1.5 bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-medium text-white"
            >
              • {b.title}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            onClick={openCatalog}
            className="min-h-[44px] bg-white text-[var(--color-ink)] px-7 py-3 text-xs tracking-widest uppercase font-semibold hover:bg-[var(--color-accent)] transition"
          >
            {h.primaryCta[lang]}
          </button>
          <button
            onClick={openSize}
            className="min-h-[44px] bg-black/40 backdrop-blur-sm border border-white/30 text-white px-7 py-3 text-xs tracking-widest uppercase font-medium hover:bg-white hover:text-black transition"
          >
            {h.secondaryCta[lang]}
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-4">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Слайд ${i + 1}`}
              className={`h-1 transition-all ${idx === i ? 'w-8 bg-white' : 'w-4 bg-white/45 hover:bg-white/75'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
