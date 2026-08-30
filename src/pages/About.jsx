import { motion } from 'framer-motion'
import { aboutImages } from '../data/imageConfig.js'

const TEAM = [
  {
    initials: 'RM',
    name: 'Rabia Muneeb',
    role: 'Founder & Creative Director',
    quote: 'Bringing elegance, creativity, and timeless fashion together.',
  },
  {
    initials: 'MI',
    name: 'Muneeb Iqbal',
    role: 'Co-Founder & Technology Director',
    quote: 'Building the digital future behind the Rabia M experience.',
  },
  {
    initials: 'ZS',
    name: 'Zaviyar Sikander',
    role: 'Chief Inspiration Officer 💙',
    quote: 'The little inspiration behind our biggest dreams.',
  },
]

export default function About() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-semibold uppercase tracking-[0.3em] text-gold"
        >
          Our Story
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-3 font-heading text-4xl font-semibold text-ink sm:text-5xl"
        >
          More Than Fashion. A Story of Elegance.
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-ink/70"
        >
          <p>
            Rabia M began with a simple belief: that modern Pakistani fashion could be both deeply rooted in
            heritage and unmistakably contemporary. Every piece we design carries the weight of craftsmanship —
            hand-finished embroidery, considered fabric, and silhouettes built to move with you.
          </p>
          <p>
            We design for women who carry many roles in one day, and who deserve clothing that feels as
            confident and unhurried as they are. Timeless over trend. Considered over disposable. That is the
            Rabia M standard.
          </p>
          <p>
            Behind every collection is a family — one that believes creativity is best built together, and that
            a brand, like a home, grows stronger when it holds space for everyone who shaped it.
          </p>
        </motion.div>
      </section>

      <section className="grid gap-1 sm:grid-cols-2">
        <img src={aboutImages.story} alt="Rabia M craftsmanship" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        <img src={aboutImages.craft} alt="Rabia M fabric detail" loading="lazy" className="aspect-[4/5] w-full object-cover" />
      </section>

      <section id="team" className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">The Family Behind Rabia M</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold text-ink sm:text-4xl">The People Behind Rabia M</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-ink/60">
          Every great story begins with inspiration. Ours begins at home.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center gap-4 border border-ink/10 bg-beige/40 px-6 py-10"
            >
              <div className="grid h-20 w-20 place-items-center rounded-full border border-gold bg-ivory font-heading text-2xl font-semibold text-burgundy">
                {member.initials}
              </div>
              <div>
                <p className="font-heading text-xl font-semibold text-ink">{member.name}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gold">{member.role}</p>
              </div>
              <p className="text-sm italic text-ink/60">"{member.quote}"</p>
            </motion.div>
          ))}
        </div>

        <p className="mt-14 font-heading text-lg italic text-ink/70">
          A family dream. A shared vision. A timeless story.
        </p>
      </section>
    </div>
  )
}
