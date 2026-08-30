import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import Accordion from '../components/common/Accordion.jsx'

const FAQS = [
  { title: 'What are your delivery times?', content: 'Standard delivery takes 3–5 working days across Pakistan; express delivery takes 1–2 working days.' },
  { title: 'Do you ship internationally?', content: 'Currently Rabia M ships within Pakistan only. International shipping is coming soon.' },
  { title: 'How do I track my order?', content: 'Once your order ships, tracking details are sent to your registered email and available under My Orders.' },
]

const SHIPPING = [
  { title: 'Shipping Rates', content: 'Free shipping on orders above Rs. 10,000. Standard delivery is Rs. 350, express delivery is Rs. 600.' },
]

const RETURNS = [
  { title: 'Exchange & Returns Policy', content: 'Unstitched and unworn items may be exchanged within 7 days of delivery. Sale items are final and not eligible for return.' },
]

const SIZE_GUIDE = [
  { title: 'Size Chart', content: 'S (Bust 36"), M (Bust 38"), L (Bust 40"), XL (Bust 42"), XXL (Bust 44"). Unstitched pieces include full fabric length for custom tailoring.' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message.trim()) {
      setError('Please fill in all fields with a valid email.')
      return
    }
    setError('')
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-8">
      <h1 className="font-heading text-4xl font-semibold text-ink">Contact Us</h1>
      <p className="mt-2 max-w-md text-sm text-ink/60">
        We'd love to hear from you — questions, feedback, or styling advice.
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div>
          <div className="space-y-4 text-sm text-ink/70">
            <p className="flex items-center gap-3">
              <Mail size={16} /> hello@rabiam.pk
            </p>
            <p className="flex items-center gap-3">
              <Phone size={16} /> +92 300 0000000
            </p>
            <p className="flex items-center gap-3">
              <MapPin size={16} /> Lahore, Pakistan
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            <input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input resize-none"
            />
            {error && <p className="text-xs text-burgundy">{error}</p>}
            {sent && <p className="text-xs text-ink/70">Thank you — we'll be in touch shortly.</p>}
            <button className="bg-ink py-3.5 text-xs font-semibold uppercase tracking-wide text-ivory">
              Send Message
            </button>
          </form>
        </div>

        <div className="space-y-10">
          <div id="faqs">
            <h2 className="mb-3 font-heading text-xl font-semibold">FAQs</h2>
            <Accordion items={FAQS} />
          </div>
          <div id="shipping">
            <h2 className="mb-3 font-heading text-xl font-semibold">Shipping</h2>
            <Accordion items={SHIPPING} />
          </div>
          <div id="returns">
            <h2 className="mb-3 font-heading text-xl font-semibold">Returns & Exchanges</h2>
            <Accordion items={RETURNS} />
          </div>
          <div id="size-guide">
            <h2 className="mb-3 font-heading text-xl font-semibold">Size Guide</h2>
            <Accordion items={SIZE_GUIDE} />
          </div>
        </div>
      </div>
    </div>
  )
}
