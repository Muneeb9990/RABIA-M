import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <p className="font-heading text-6xl font-semibold text-ink/20">404</p>
      <h1 className="mt-4 font-heading text-2xl font-semibold text-ink">Page Not Found</h1>
      <p className="mt-2 text-sm text-ink/60">The page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-6 bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-wide text-ivory">
        Back to Home
      </Link>
    </div>
  )
}
