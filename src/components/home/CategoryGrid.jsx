import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CATEGORIES } from '../../data/categories.js'
import SectionHeading from '../common/SectionHeading.jsx'

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-8xl px-4 py-20 sm:px-8">
      <SectionHeading eyebrow="The Edit" title="Shop by Category" subtitle="Every category, curated for effortless elegance." />
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
          >
            <Link to={`/collection/${cat.slug}`} className="group relative block aspect-[3/4] overflow-hidden">
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 p-4 text-center text-ivory">
                <p className="font-heading text-lg font-semibold sm:text-xl">{cat.name}</p>
                <span className="text-[10px] font-semibold uppercase tracking-widest opacity-0 transition-opacity group-hover:opacity-100">
                  Shop Now
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
