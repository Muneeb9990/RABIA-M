import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const { signup, loginWithGoogle, firebaseReady } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim()) return setError('Enter your full name.')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    if (password !== confirm) return setError('Passwords do not match.')

    setLoading(true)
    try {
      await signup(name, email, password)
      navigate('/account')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError('')
    try {
      await loginWithGoogle()
      navigate('/account')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-8">
      <h1 className="font-heading text-3xl font-semibold text-ink">Create Account</h1>
      <p className="mt-2 text-sm text-ink/60">Join the Rabia M world.</p>

      {!firebaseReady && (
        <p className="mt-4 border border-gold/40 bg-beige px-4 py-3 text-xs text-ink/70">
          Firebase isn't configured yet — copy <code>.env.example</code> to <code>.env</code> and add your project
          credentials to enable sign up.
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="input" />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className="input"
        />
        {error && <p className="text-xs text-burgundy">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="bg-ink py-3.5 text-xs font-semibold uppercase tracking-wide text-ivory disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'Sign Up'}
        </button>
      </form>

      <button
        onClick={handleGoogle}
        className="mt-3 border border-ink/20 py-3.5 text-xs font-semibold uppercase tracking-wide text-ink"
      >
        Continue with Google
      </button>

      <p className="mt-6 text-center text-sm text-ink/60">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-ink underline">
          Login
        </Link>
      </p>
    </div>
  )
}
