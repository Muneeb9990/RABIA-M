import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const MESSAGES = [
  'FREE SHIPPING ON ORDERS ABOVE RS. 10,000',
  'NEW COLLECTION NOW LIVE',
  'EASY EXCHANGE & RETURNS',
  'PREMIUM PAKISTANI FASHION',
]

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % MESSAGES.length), 3800)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative flex h-9 items-center justify-center overflow-hidden bg-ink text-ivory">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="px-4 text-center text-[11px] font-medium tracking-wide"
        >
          {MESSAGES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
