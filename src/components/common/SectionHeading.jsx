import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col gap-2 ${alignClass}`}
    >
      {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>}
      <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
      {subtitle && <p className="max-w-md text-sm text-ink/60">{subtitle}</p>}
    </motion.div>
  )
}
