import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, X } from 'lucide-react'
import { CATEGORIES, SIZES, COLORS } from '../data/categories.js'
import { getNewArrivals, getSaleProducts, getProductsByCategory } from '../data/products.js'
import ProductCard from '../components/common/ProductCard.jsx'
import Breadcrumb from '../components/common/Breadcrumb.jsx'

const PRICE_BUCKETS = [
  { label: 'Under Rs. 10,000', min: 0, max: 10000 },
  { label: 'Rs. 10,000 – 20,000', min: 10000, max: 20000 },
  { label: 'Rs. 20,000 – 30,000', min: 20000, max: 30000 },
  { label: 'Above Rs. 30,000', min: 30000, max: Infinity },
]

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

export default function Collection({ mode = 'category' }) {
  const { slug } = useParams()
  const [sizeFilter, setSizeFilter] = useState([])
  const [colorFilter, setColorFilter] = useState([])
  const [priceFilter, setPriceFilter] = useState(null)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    setSizeFilter([])
    setColorFilter([])
    setPriceFilter(null)
    setInStockOnly(false)
    setSort('featured')
  }, [slug, mode])

  const baseProducts = useMemo(() => {
    if (mode === 'new') return getNewArrivals(100)
    if (mode === 'sale') return getSaleProducts()
    return getProductsByCategory(slug)
  }, [mode, slug])

  const title = useMemo(() => {
    if (mode === 'new') return 'New Arrivals'
    if (mode === 'sale') return 'Sale'
    return CATEGORIES.find((c) => c.slug === slug)?.name || 'Collection'
  }, [mode, slug])

  const filtered = useMemo(() => {
    let list = [...baseProducts]
    if (sizeFilter.length) list = list.filter((p) => p.sizes.some((s) => sizeFilter.includes(s)))
    if (colorFilter.length) list = list.filter((p) => p.colors.some((c) => colorFilter.includes(c)))
    if (priceFilter) list = list.filter((p) => p.price >= priceFilter.min && p.price < priceFilter.max)
    if (inStockOnly) list = list.filter((p) => p.inStock)

    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    else if (sort === 'newest') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))

    return list
  }, [baseProducts, sizeFilter, colorFilter, priceFilter, inStockOnly, sort])

  const toggle = (setter) => (value) => {
    setter((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))
  }

  const FilterPanel = (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink">Size</p>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => toggle(setSizeFilter)(s)}
              className={`border px-3 py-1.5 text-xs ${
                sizeFilter.includes(s) ? 'border-ink bg-ink text-ivory' : 'border-ink/20 text-ink/70'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink">Color</p>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => toggle(setColorFilter)(c)}
              className={`border px-3 py-1.5 text-xs ${
                colorFilter.includes(c) ? 'border-ink bg-ink text-ivory' : 'border-ink/20 text-ink/70'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink">Price</p>
        <div className="flex flex-col gap-2">
          {PRICE_BUCKETS.map((b) => (
            <label key={b.label} className="flex items-center gap-2 text-sm text-ink/70">
              <input
                type="radio"
                name="price"
                checked={priceFilter?.label === b.label}
                onChange={() => setPriceFilter(priceFilter?.label === b.label ? null : b)}
              />
              {b.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink">Availability</p>
        <label className="flex items-center gap-2 text-sm text-ink/70">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
          In Stock Only
        </label>
      </div>
    </div>
  )

  return (
    <div className="mx-auto max-w-8xl px-4 py-10 sm:px-8">
      <Breadcrumb items={[{ label: title }]} />
      <div className="mt-4 flex items-end justify-between">
        <h1 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">{title}</h1>
        <p className="text-xs text-ink/50">{filtered.length} products</p>
      </div>

      <div className="mt-8 flex gap-10">
        <aside className="hidden w-56 flex-shrink-0 lg:block">{FilterPanel}</aside>

        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 border border-ink/20 px-4 py-2 text-xs font-semibold uppercase tracking-wide lg:hidden"
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="ml-auto border border-ink/20 bg-ivory px-3 py-2 text-xs font-medium uppercase tracking-wide outline-none"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  Sort: {o.label}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="py-20 text-center text-sm text-ink/50">No products match these filters yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-ink/40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85%] overflow-y-auto bg-ivory p-6 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-wide">Filters</p>
                <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                  <X size={20} />
                </button>
              </div>
              {FilterPanel}
              <button
                onClick={() => setFiltersOpen(false)}
                className="mt-8 w-full bg-ink py-3 text-xs font-semibold uppercase tracking-wide text-ivory"
              >
                Show {filtered.length} Results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
