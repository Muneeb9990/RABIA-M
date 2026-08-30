import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PRODUCTS } from '../../data/products.js'
import ProductCard from '../common/ProductCard.jsx'
import SectionHeading from '../common/SectionHeading.jsx'

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Best Sellers', value: 'best-sellers' },
  { label: 'Luxury Pret', value: 'luxury-pret' },
  { label: 'Unstitched', value: 'unstitched' },
  { label: 'Kids', value: 'kids' },
]

export default function MostLoved() {
  const [active, setActive] = useState('all')

  const filtered = useMemo(() => {
    if (active === 'all') return PRODUCTS.slice(0, 8)
    if (active === 'best-sellers') return PRODUCTS.filter((p) => p.bestSeller).slice(0, 8)
    return PRODUCTS.filter((p) => p.category === active).slice(0, 8)
  }, [active])

  return (
    <section className="mx-auto max-w-8xl px-4 py-20 sm:px-8">
      <SectionHeading eyebrow="Most Loved" title="Trending Now" subtitle="The pieces our community can't get enough of." />

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setActive(f.value)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
              active === f.value ? 'border-ink bg-ink text-ivory' : 'border-ink/20 text-ink/60 hover:border-ink'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4"
        >
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
