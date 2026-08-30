import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { formatPKR } from '../utils/format.js'

const VALID_PROMOS = { RABIAM10: 0.1, WELCOME15: 0.15 }

export default function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart()
  const navigate = useNavigate()
  const [promoInput, setPromoInput] = useState('')
  const [promo, setPromo] = useState(null)
  const [promoError, setPromoError] = useState('')

  const applyPromo = (e) => {
    e.preventDefault()
    const code = promoInput.trim().toUpperCase()
    if (VALID_PROMOS[code]) {
      setPromo({ code, rate: VALID_PROMOS[code] })
      setPromoError('')
    } else {
      setPromo(null)
      setPromoError('Invalid or expired promo code.')
    }
  }

  const discount = promo ? subtotal * promo.rate : 0
  const shipping = subtotal >= 10000 || subtotal === 0 ? 0 : 350
  const total = subtotal - discount + shipping

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-8xl flex-col items-center gap-4 px-4 py-32 text-center">
        <ShoppingBag size={44} className="text-ink/20" />
        <h1 className="font-heading text-2xl font-semibold">Your bag is empty</h1>
        <p className="text-sm text-ink/60">Explore the collection and find something you love.</p>
        <Link to="/new-arrivals" className="bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-wide text-ivory">
          Shop New Arrivals
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-8xl px-4 py-10 sm:px-8">
      <h1 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">Shopping Bag</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-2">
          {items.map((item) => (
            <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 py-5">
              <img src={item.image} alt={item.name} className="h-32 w-24 flex-shrink-0 object-cover" />
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-heading text-lg">{item.name}</p>
                    <p className="text-xs text-ink/50">
                      {item.size} / {item.color}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId, item.size, item.color)}
                    aria-label="Remove item"
                    className="text-ink/40 hover:text-ink"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 border border-ink/20 px-3 py-1.5">
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-5 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <span className="font-medium">{formatPKR(item.price * item.quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit border border-ink/10 p-6">
          <h2 className="font-heading text-xl font-semibold">Order Summary</h2>

          <form onSubmit={applyPromo} className="mt-4 flex gap-2">
            <input
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Promo code"
              className="w-full border border-ink/20 px-3 py-2 text-sm outline-none focus:border-ink"
            />
            <button type="submit" className="whitespace-nowrap border border-ink px-4 py-2 text-xs font-semibold uppercase">
              Apply
            </button>
          </form>
          {promoError && <p className="mt-2 text-xs text-burgundy">{promoError}</p>}
          {promo && <p className="mt-2 text-xs text-ink/60">Code "{promo.code}" applied — {promo.rate * 100}% off.</p>}
          <p className="mt-2 text-[11px] text-ink/40">Try RABIAM10 or WELCOME15</p>

          <div className="mt-6 space-y-2 border-t border-ink/10 pt-4 text-sm">
            <div className="flex justify-between text-ink/70">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            {promo && (
              <div className="flex justify-between text-burgundy">
                <span>Discount</span>
                <span>-{formatPKR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink/70">
              <span>Delivery</span>
              <span>{shipping === 0 ? 'Free' : formatPKR(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-2 font-heading text-lg font-semibold">
              <span>Total</span>
              <span>{formatPKR(total)}</span>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-ink/50">Estimated delivery: 3–5 working days across Pakistan.</p>

          <button
            onClick={() => navigate('/checkout')}
            className="mt-6 w-full bg-ink py-3.5 text-xs font-semibold uppercase tracking-wide text-ivory"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}
