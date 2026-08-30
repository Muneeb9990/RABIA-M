import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login, loginWithGoogle, resetPassword, firebaseReady } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setInfo('')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')

    setLoading(true)
    try {
      await login(email, password)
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

  const handleForgot = async () => {
    setError('')
    setInfo('')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter your email above first.')
    try {
      await resetPassword(email)
      setInfo('Password reset email sent.')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-8">
      <h1 className="font-heading text-3xl font-semibold text-ink">Login</h1>
      <p className="mt-2 text-sm text-ink/60">Welcome back to Rabia M.</p>

      {!firebaseReady && (
        <p className="mt-4 border border-gold/40 bg-beige px-4 py-3 text-xs text-ink/70">
          Firebase isn't configured yet — copy <code>.env.example</code> to <code>.env</code> and add your project
          credentials to enable sign in.
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
        />
        {error && <p className="text-xs text-burgundy">{error}</p>}
        {info && <p className="text-xs text-ink/70">{info}</p>}
        <button type="button" onClick={handleForgot} className="self-end text-xs text-ink/50 underline">
          Forgot password?
        </button>
        <button
          type="submit"
          disabled={loading}
          className="bg-ink py-3.5 text-xs font-semibold uppercase tracking-wide text-ivory disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Login'}
        </button>
      </form>

      <button
        onClick={handleGoogle}
        className="mt-3 border border-ink/20 py-3.5 text-xs font-semibold uppercase tracking-wide text-ink"
      >
        Continue with Google
      </button>

      <p className="mt-6 text-center text-sm text-ink/60">
        Don't have an account?{' '}
        <Link to="/signup" className="font-semibold text-ink underline">
          Sign Up
        </Link>
      </p>
    </div>
  )
}
