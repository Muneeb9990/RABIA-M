import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { placeOrder } from '../services/orderService.js'
import { formatPKR } from '../utils/format.js'

const STEPS = ['Customer Information', 'Shipping Address', 'Delivery Method', 'Payment', 'Confirmation']

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)
  const [orderId, setOrderId] = useState(null)

  const [customer, setCustomer] = useState({ name: '', email: '', phone: '' })

  // Firebase auth hydrates asynchronously, so `user` can still be null on the
  // very first render even when a session exists — fill the fields in once
  // it resolves, without overwriting anything the shopper has already typed.
  useEffect(() => {
    if (!user) return
    setCustomer((prev) => ({
      ...prev,
      name: prev.name || user.displayName || '',
      email: prev.email || user.email || '',
    }))
  }, [user])
  const [shipping, setShipping] = useState({ address: '', city: '', postalCode: '' })
  const [deliveryMethod, setDeliveryMethod] = useState('standard')
  const [paymentMethod, setPaymentMethod] = useState('cod')

  const shippingCost = subtotal >= 10000 ? 0 : deliveryMethod === 'express' ? 600 : 350
  const total = subtotal + shippingCost

  if (items.length === 0 && !orderId) {
    return (
      <div className="mx-auto max-w-8xl px-4 py-32 text-center">
        <h1 className="font-heading text-2xl font-semibold">Your bag is empty</h1>
        <Link to="/new-arrivals" className="mt-4 inline-block bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-wide text-ivory">
          Shop New Arrivals
        </Link>
      </div>
    )
  }

  const validateStep = () => {
    const errs = {}
    if (step === 0) {
      if (!customer.name.trim()) errs.name = 'Name is required.'
      if (!/^\S+@\S+\.\S+$/.test(customer.email)) errs.email = 'Enter a valid email.'
      if (!/^\+?\d{10,13}$/.test(customer.phone.replace(/\s/g, ''))) errs.phone = 'Enter a valid phone number.'
    }
    if (step === 1) {
      if (!shipping.address.trim()) errs.address = 'Address is required.'
      if (!shipping.city.trim()) errs.city = 'City is required.'
      if (!/^\d{4,6}$/.test(shipping.postalCode)) errs.postalCode = 'Enter a valid postal code.'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const goNext = () => {
    if (!validateStep()) return
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  const goBack = () => setStep((s) => Math.max(s - 1, 0))

  const handlePlaceOrder = async () => {
    setPlacing(true)
    try {
      const order = await placeOrder({
        uid: user?.uid,
        items,
        total,
        customer,
        shipping,
        deliveryMethod,
        paymentMethod,
      })
      setOrderId(order.id)
      clearCart()
      setStep(4)
    } catch (err) {
      setErrors({ order: err.message })
    } finally {
      setPlacing(false)
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
      <h1 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">Checkout</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        {STEPS.map((label, i) => (
          <div
            key={label}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide ${
              i === step ? 'border-ink bg-ink text-ivory' : i < step ? 'border-ink/40 text-ink/60' : 'border-ink/15 text-ink/30'
            }`}
          >
            {i < step ? <Check size={12} /> : i + 1}
            <span className="hidden sm:inline">{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-xl font-semibold">Customer Information</h2>
              <Field label="Full Name" error={errors.name}>
                <input
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  className="input"
                />
              </Field>
              <Field label="Phone Number" error={errors.phone}>
                <input
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder="03XXXXXXXXX"
                  className="input"
                />
              </Field>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-xl font-semibold">Shipping Address</h2>
              <Field label="Street Address" error={errors.address}>
                <input
                  value={shipping.address}
                  onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                  className="input"
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="City" error={errors.city}>
                  <input
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    className="input"
                  />
                </Field>
                <Field label="Postal Code" error={errors.postalCode}>
                  <input
                    value={shipping.postalCode}
                    onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                    className="input"
                  />
                </Field>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-xl font-semibold">Delivery Method</h2>
              {[
                { id: 'standard', label: 'Standard Delivery (3–5 days)', price: subtotal >= 10000 ? 0 : 350 },
                { id: 'express', label: 'Express Delivery (1–2 days)', price: subtotal >= 10000 ? 0 : 600 },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex cursor-pointer items-center justify-between border px-4 py-3 text-sm ${
                    deliveryMethod === opt.id ? 'border-ink' : 'border-ink/15'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={deliveryMethod === opt.id}
                      onChange={() => setDeliveryMethod(opt.id)}
                    />
                    {opt.label}
                  </span>
                  <span>{opt.price === 0 ? 'Free' : formatPKR(opt.price)}</span>
                </label>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-xl font-semibold">Payment</h2>
              {[
                { id: 'cod', label: 'Cash on Delivery' },
                { id: 'bank', label: 'Bank Transfer (details sent via email)' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-sm ${
                    paymentMethod === opt.id ? 'border-ink' : 'border-ink/15'
                  }`}
                >
                  <input type="radio" checked={paymentMethod === opt.id} onChange={() => setPaymentMethod(opt.id)} />
                  {opt.label}
                </label>
              ))}
              <p className="text-[11px] text-ink/50">
                This is a portfolio demo checkout — no real payment is processed.
              </p>
              {errors.order && <p className="text-xs text-burgundy">{errors.order}</p>}
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-ink text-ivory">
                <Check size={24} />
              </div>
              <h2 className="font-heading text-2xl font-semibold">Order Confirmed</h2>
              <p className="text-sm text-ink/60">Order ID: {orderId}</p>
              <p className="max-w-sm text-sm text-ink/60">
                Thank you, {customer.name}. A confirmation has been recorded for your Rabia M order.
              </p>
              <Link to="/account/orders" className="mt-3 bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-wide text-ivory">
                View My Orders
              </Link>
            </div>
          )}

          {step < 4 && (
            <div className="mt-8 flex gap-3">
              {step > 0 && (
                <button onClick={goBack} className="border border-ink px-6 py-3 text-xs font-semibold uppercase tracking-wide">
                  Back
                </button>
              )}
              {step < 3 ? (
                <button onClick={goNext} className="flex-1 bg-ink py-3 text-xs font-semibold uppercase tracking-wide text-ivory">
                  Continue
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  disabled={placing}
                  className="flex-1 bg-ink py-3 text-xs font-semibold uppercase tracking-wide text-ivory disabled:opacity-60"
                >
                  {placing ? 'Placing Order…' : 'Place Order'}
                </button>
              )}
            </div>
          )}
        </div>

        {step < 4 && (
          <div className="h-fit border border-ink/10 p-6">
            <h2 className="font-heading text-lg font-semibold">Order Summary</h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex justify-between text-sm text-ink/70">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatPKR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2 border-t border-ink/10 pt-4 text-sm">
              <div className="flex justify-between text-ink/70">
                <span>Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink/70">
                <span>Delivery</span>
                <span>{shippingCost === 0 ? 'Free' : formatPKR(shippingCost)}</span>
              </div>
              <div className="flex justify-between border-t border-ink/10 pt-2 font-heading text-lg font-semibold">
                <span>Total</span>
                <span>{formatPKR(total)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-wide text-ink/70">{label}</span>
      {children}
      {error && <span className="text-xs text-burgundy">{error}</span>}
    </label>
  )
}
