import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search as SearchIcon } from 'lucide-react'
import { fetchSearchResults } from '../services/productService.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import ProductCard from '../components/common/ProductCard.jsx'

const TRENDING = ['Luxury Pret', 'Lawn', 'Formal', 'Kids', 'Sale']

export default function Search() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const query = params.get('q') || ''
  const [input, setInput] = useState(query)
  const [results, setResults] = useState([])
  const [recent, setRecent] = useLocalStorage('rabiam_recent_searches', [])

  useEffect(() => {
    setInput(query)
    if (query) {
      fetchSearchResults(query).then(setResults)
      setRecent((prev) => [query, ...prev.filter((r) => r.toLowerCase() !== query.toLowerCase())].slice(0, 6))
    } else {
      setResults([])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  const submit = (e) => {
    e.preventDefault()
    if (input.trim()) navigate(`/search?q=${encodeURIComponent(input.trim())}`)
  }

  return (
    <div className="mx-auto max-w-8xl px-4 py-10 sm:px-8">
      <form onSubmit={submit} className="relative mx-auto max-w-xl">
        <SearchIcon size={18} className="absolute left-0 top-1/2 -translate-y-1/2 text-ink/40" />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="search"
          placeholder="Search for products, categories..."
          className="w-full border-b border-ink/30 bg-transparent py-3 pl-7 font-heading text-2xl outline-none placeholder:text-ink/30"
        />
      </form>

      {!query && (
        <div className="mx-auto mt-10 max-w-xl">
          {recent.length > 0 && (
            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink/50">Recent Searches</p>
              <div className="flex flex-wrap gap-2">
                {recent.map((r) => (
                  <button
                    key={r}
                    onClick={() => navigate(`/search?q=${encodeURIComponent(r)}`)}
                    className="rounded-full border border-ink/20 px-4 py-2 text-xs text-ink/70"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink/50">Trending Searches</p>
          <div className="flex flex-wrap gap-2">
            {TRENDING.map((t) => (
              <button
                key={t}
                onClick={() => navigate(`/search?q=${encodeURIComponent(t)}`)}
                className="rounded-full border border-ink/20 px-4 py-2 text-xs text-ink/70"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {query && (
        <div className="mt-10">
          <p className="mb-6 text-sm text-ink/60">
            {results.length} results for "<span className="text-ink">{query}</span>"
          </p>
          {results.length === 0 ? (
            <p className="py-16 text-center text-sm text-ink/50">No products found. Try another search term.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {results.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
