import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { heroImages } from '../../data/imageConfig.js'

const SLIDES = [
  {
    image: heroImages.primary,
    eyebrow: 'THE NEW COLLECTION',
    title: 'Elegance, Designed for Every Story.',
    cta: 'Shop New Arrivals',
    to: '/new-arrivals',
  },
  {
    image: heroImages.secondary,
    eyebrow: 'LUXURY FORMALS',
    title: 'Crafted for the Moments That Matter.',
    cta: 'Explore Formals',
    to: '/collection/luxury-formals',
  },
]

export default function Hero() {
  const [index, setIndex] = useState(0)

  return (
    <section className="relative h-[85vh] min-h-[520px] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={SLIDES[index].image}
            alt={SLIDES[index].title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-16 text-center text-ivory sm:pb-24">
        <motion.p
          key={`eyebrow-${index}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-xs font-semibold uppercase tracking-[0.3em]"
        >
          {SLIDES[index].eyebrow}
        </motion.p>
        <motion.h1
          key={`title-${index}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-3 max-w-lg font-heading text-4xl font-semibold leading-tight sm:text-5xl"
        >
          {SLIDES[index].title}
        </motion.h1>
        <motion.div
          key={`cta-${index}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          <Link
            to={SLIDES[index].to}
            className="mt-6 inline-flex items-center gap-2 border border-ivory px-7 py-3 text-xs font-semibold uppercase tracking-wide transition hover:bg-ivory hover:text-ink"
          >
            {SLIDES[index].cta} <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="mt-8 flex gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-ivory' : 'w-4 bg-ivory/40'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
