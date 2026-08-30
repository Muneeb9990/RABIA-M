import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Gallery({ images, name }) {
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  return (
    <div className="flex flex-col gap-3 sm:flex-row-reverse">
      <div className="relative aspect-[3/4] flex-1 overflow-hidden bg-beige">
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={images[active]}
            alt={`${name} — view ${active + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setZoomed((z) => !z)}
            className={`h-full w-full cursor-zoom-in object-cover transition-transform duration-500 ${
              zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
            }`}
          />
        </AnimatePresence>
      </div>
      <div className="flex gap-3 sm:flex-col">
        {images.map((img, i) => (
          <button
            key={img}
            onClick={() => setActive(i)}
            className={`aspect-[3/4] w-16 flex-shrink-0 overflow-hidden border sm:w-20 ${
              active === i ? 'border-ink' : 'border-transparent'
            }`}
          >
            <img src={img} alt={`${name} thumbnail ${i + 1}`} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
