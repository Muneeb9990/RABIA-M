import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogOut, Package, MapPin, Settings, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { getOrdersForUser } from '../services/orderService.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { formatOrderDate, formatPKR } from '../utils/format.js'

const TABS = [
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'settings', label: 'Account Settings', icon: Settings },
]

export default function Account() {
  const { user, logout, firebaseReady } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [tab, setTab] = useState(location.pathname.endsWith('/orders') ? 'orders' : 'profile')
  const [orders, setOrders] = useState([])
  const [addresses, setAddresses] = useLocalStorage('rabiam_addresses', [])
  const [newAddress, setNewAddress] = useState({ label: '', address: '', city: '' })

  useEffect(() => {
    getOrdersForUser(user?.uid).then(setOrders)
  }, [user])

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const addAddress = (e) => {
    e.preventDefault()
    if (!newAddress.address.trim() || !newAddress.city.trim()) return
    setAddresses([...addresses, { ...newAddress, id: Date.now() }])
    setNewAddress({ label: '', address: '', city: '' })
  }

  if (firebaseReady && !user) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-semibold">My Account</h1>
        <p className="mt-3 text-sm text-ink/60">Please log in to view your account.</p>
        <Link to="/login" className="mt-5 inline-block bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-wide text-ivory">
          Login
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-8xl px-4 py-10 sm:px-8">
      <h1 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">My Account</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-4">
        <aside className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 whitespace-nowrap border px-4 py-2.5 text-xs font-semibold uppercase tracking-wide lg:justify-start ${
                tab === id ? 'border-ink bg-ink text-ivory' : 'border-ink/15 text-ink/60'
              }`}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 whitespace-nowrap border border-ink/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-burgundy"
          >
            <LogOut size={14} /> Logout
          </button>
        </aside>

        <div className="lg:col-span-3">
          {tab === 'profile' && (
            <div>
              <h2 className="font-heading text-xl font-semibold">Profile</h2>
              <div className="mt-4 space-y-2 text-sm text-ink/70">
                <p>
                  <span className="font-semibold text-ink">Name:</span> {user?.displayName || 'Guest User (demo mode)'}
                </p>
                <p>
                  <span className="font-semibold text-ink">Email:</span> {user?.email || 'Not signed in'}
                </p>
              </div>
              {!firebaseReady && (
                <p className="mt-4 max-w-md border border-gold/40 bg-beige px-4 py-3 text-xs text-ink/70">
                  Firebase isn't configured — you're viewing demo account data. Set up your .env to enable real
                  accounts.
                </p>
              )}
            </div>
          )}

          {tab === 'orders' && (
            <div>
              <h2 className="font-heading text-xl font-semibold">My Orders</h2>
              {orders.length === 0 ? (
                <p className="mt-4 text-sm text-ink/60">You haven't placed any orders yet.</p>
              ) : (
                <div className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
                  {orders.map((order) => (
                    <div key={order.id} className="py-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold">Order #{order.id.toString().slice(-6)}</p>
                        <span className="text-xs uppercase tracking-wide text-ink/50">{order.status}</span>
                      </div>
                      <p className="mt-1 text-xs text-ink/50">
                        {formatOrderDate(order.createdAt)} ·{' '}
                        {order.items?.reduce((sum, i) => sum + (i.quantity || 1), 0) || 0} item(s)
                      </p>
                      <p className="mt-1 text-sm font-medium">{formatPKR(order.total)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'addresses' && (
            <div>
              <h2 className="font-heading text-xl font-semibold">Addresses</h2>
              {addresses.length > 0 && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {addresses.map((a) => (
                    <div key={a.id} className="border border-ink/15 p-4 text-sm">
                      <p className="font-semibold">{a.label || 'Address'}</p>
                      <p className="mt-1 text-ink/70">{a.address}</p>
                      <p className="text-ink/70">{a.city}</p>
                    </div>
                  ))}
                </div>
              )}
              <form onSubmit={addAddress} className="mt-6 flex max-w-sm flex-col gap-3">
                <input
                  placeholder="Label (e.g. Home, Office)"
                  value={newAddress.label}
                  onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                  className="input"
                />
                <input
                  placeholder="Street Address"
                  value={newAddress.address}
                  onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                  className="input"
                />
                <input
                  placeholder="City"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  className="input"
                />
                <button className="border border-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-wide">
                  Add Address
                </button>
              </form>
            </div>
          )}

          {tab === 'settings' && (
            <div>
              <h2 className="font-heading text-xl font-semibold">Account Settings</h2>
              <p className="mt-4 max-w-md text-sm text-ink/60">
                To change your password, use "Forgot password" on the login screen — a reset link will be sent to
                your registered email.
              </p>
              <button
                onClick={handleLogout}
                className="mt-6 border border-burgundy px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-burgundy"
              >
                Logout of Rabia M
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
