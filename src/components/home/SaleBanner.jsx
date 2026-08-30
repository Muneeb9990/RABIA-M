import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { saleBanner } from '../../data/imageConfig.js'

function getTimeLeft(target) {
  const diff = Math.max(target - Date.now(), 0)
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  }
}

export default function SaleBanner() {
  const [target] = useState(() => Date.now() + 1000 * 60 * 60 * 52) // ~2 days
  const [time, setTime] = useState(() => getTimeLeft(target))

  useEffect(() => {
    const t = setInterval(() => setTime(getTimeLeft(target)), 1000)
    return () => clearInterval(t)
  }, [target])

  return (
    <section className="relative my-4 h-[55vh] min-h-[400px] w-full overflow-hidden">
      <img src={saleBanner} alt="The Rabia M Sale" loading="lazy" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-burgundy/60" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-semibold uppercase tracking-[0.3em]"
        >
          The Rabia M Sale
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-3 font-heading text-4xl font-semibold sm:text-5xl"
        >
          Up to 50% Off
        </motion.h2>

        <div className="mt-6 flex gap-3">
          {[
            ['Days', time.d],
            ['Hrs', time.h],
            ['Min', time.m],
            ['Sec', time.s],
          ].map(([label, value]) => (
            <div key={label} className="flex w-16 flex-col items-center border border-ivory/40 py-2">
              <span className="font-heading text-2xl font-semibold">{String(value).padStart(2, '0')}</span>
              <span className="text-[9px] uppercase tracking-wide">{label}</span>
            </div>
          ))}
        </div>

        <Link
          to="/sale"
          className="mt-7 inline-flex items-center gap-2 bg-ivory px-7 py-3 text-xs font-semibold uppercase tracking-wide text-ink transition hover:bg-ivory/90"
        >
          Shop the Sale <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  )
}
