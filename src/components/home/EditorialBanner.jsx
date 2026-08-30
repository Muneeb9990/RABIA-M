import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { editorialBanner } from '../../data/imageConfig.js'

export default function EditorialBanner() {
  return (
    <section className="relative my-4 h-[60vh] min-h-[420px] w-full overflow-hidden">
      <motion.img
        src={editorialBanner}
        alt="Rabia M Luxury Pret campaign"
        loading="lazy"
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/40" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-semibold uppercase tracking-[0.3em]"
        >
          Rabia M Luxury Pret
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-3 max-w-md font-heading text-3xl font-semibold sm:text-4xl"
        >
          Crafted for moments that deserve to be remembered.
        </motion.h2>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <Link
            to="/collection/luxury-pret"
            className="mt-6 inline-flex items-center gap-2 border border-ivory px-7 py-3 text-xs font-semibold uppercase tracking-wide transition hover:bg-ivory hover:text-ink"
          >
            Explore Collection <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
