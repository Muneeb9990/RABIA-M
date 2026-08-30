import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { formatPKR } from '../../utils/format.js'

export default function CartDrawer() {
  const { items, isDrawerOpen, setDrawerOpen, removeFromCart, updateQuantity, subtotal } = useCart()

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-ink/40"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <h2 className="font-heading text-xl font-semibold">Shopping Bag ({items.length})</h2>
              <button onClick={() => setDrawerOpen(false)} aria-label="Close bag">
                <X size={20} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag size={40} className="text-ink/20" />
                <p className="text-sm text-ink/60">Your bag is empty.</p>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-wide text-ivory"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 py-4">
                      <img src={item.image} alt={item.name} className="h-24 w-20 flex-shrink-0 object-cover" />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="font-heading text-base">{item.name}</p>
                          <p className="text-xs text-ink/50">
                            {item.size} / {item.color}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 border border-ink/20 px-2 py-1">
                            <button
                              onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-4 text-center text-xs">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="text-sm font-medium">{formatPKR(item.price * item.quantity)}</span>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.productId, item.size, item.color)}
                          className="mt-1 self-start text-[11px] uppercase tracking-wide text-ink/40 underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-ink/10 px-5 py-5">
                  <div className="mb-4 flex items-center justify-between text-sm">
                    <span className="text-ink/60">Subtotal</span>
                    <span className="font-heading text-lg font-semibold">{formatPKR(subtotal)}</span>
                  </div>
                  <p className="mb-4 text-[11px] text-ink/50">Shipping and taxes calculated at checkout.</p>
                  <Link
                    to="/cart"
                    onClick={() => setDrawerOpen(false)}
                    className="mb-2 block w-full border border-ink py-3 text-center text-xs font-semibold uppercase tracking-wide text-ink"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setDrawerOpen(false)}
                    className="block w-full bg-ink py-3 text-center text-xs font-semibold uppercase tracking-wide text-ivory"
                  >
                    Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
