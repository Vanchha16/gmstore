import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts, getCategories } from '../api/endpoints'
import ProductGrid from '../components/product/ProductGrid'
import Container from '../components/layout/Container'

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'best_sale', label: 'Best Selling' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
]

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const category = searchParams.get('category') || ''
  const type = searchParams.get('type') || ''
  const sort = searchParams.get('sort') || 'newest'
  const minPrice = searchParams.get('min') || ''
  const maxPrice = searchParams.get('max') || ''

  const [searchInput, setSearchInput] = useState(q)
  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState([])
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    setSearchInput(q)
  }, [q])

  useEffect(() => {
    getCategories()
      .then(({ data }) => setCategories((data || []).filter((c) => (c.product_count ?? 1) > 0)))
      .catch(() => {})
  }, [])

  useEffect(() => {
    setPage(1)
  }, [q, category, type, sort, minPrice, maxPrice])

  useEffect(() => {
    setLoading(true)
    getProducts({ q, category, type, sort, min: minPrice, max: maxPrice, page, limit: 20 })
      .then(({ data }) => { setProducts(data.items); setTotal(data.total) })
      .finally(() => setLoading(false))
  }, [q, category, type, sort, minPrice, maxPrice, page])

  const set = (key, val) => {
    const next = new URLSearchParams(searchParams)
    if (val) next.set(key, val); else next.delete(key)
    setSearchParams(next)
  }

  const clearAll = () => {
    setSearchInput('')
    setSearchParams({})
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    set('q', searchInput.trim())
  }

  const hasFilters = Boolean(q || category || type || minPrice || maxPrice)
  const activeCatName = categories.find((c) => c.slug === category)?.name

  return (
    <Container>
      {/* Catalog Header */}
      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-100">
              {q ? `Results for "${q}"` : activeCatName || 'Game Catalog'}
              <span className="ml-2.5 text-base font-normal text-slate-400">({total})</span>
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Browse verified game keys and accounts with instant vault delivery.
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full md:w-80">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Filter by game title..."
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 pl-9 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-violet-500 transition"
              />
              <svg className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition"
            >
              Search
            </button>
          </form>
        </div>

        {/* Active filter chips */}
        {hasFilters && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Active:</span>
            {q && (
              <button onClick={() => set('q', '')} className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 px-2.5 py-1 text-xs text-violet-300 hover:bg-violet-500/25">
                Query: {q} <span>×</span>
              </button>
            )}
            {category && (
              <button onClick={() => set('category', '')} className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 px-2.5 py-1 text-xs text-violet-300 hover:bg-violet-500/25">
                Category: {activeCatName || category} <span>×</span>
              </button>
            )}
            {type && (
              <button onClick={() => set('type', '')} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-xs text-emerald-300 hover:bg-emerald-500/25">
                Type: {type === 'game_key' ? 'Game Key' : 'Game Account'} <span>×</span>
              </button>
            )}
            {(minPrice || maxPrice) && (
              <button onClick={() => { const next = new URLSearchParams(searchParams); next.delete('min'); next.delete('max'); setSearchParams(next) }}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-700">
                Price: ${minPrice || '0'} – ${maxPrice || '∞'} <span>×</span>
              </button>
            )}
            <button onClick={clearAll} className="ml-auto text-xs font-semibold text-slate-400 hover:text-slate-200 underline">
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Mobile filter toggle */}
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <button
          onClick={() => setFiltersOpen((o) => !o)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200"
        >
          <svg className="h-4 w-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          {filtersOpen ? 'Hide Filters' : 'Filters'}
        </button>
        <select value={sort} onChange={(e) => set('sort', e.target.value)}
          className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-200 outline-none focus:border-violet-500">
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className={`w-full lg:w-60 flex-shrink-0 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
          <div className="space-y-6 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 lg:sticky lg:top-20">
            <div>
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">Category</p>
              <div className="space-y-1">
                <button onClick={() => set('category', '')}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${!category ? 'bg-violet-600/20 text-violet-300 font-semibold border border-violet-500/30' : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'}`}>
                  <span>All Categories</span>
                </button>
                {categories.map((c) => (
                  <button key={c.id} onClick={() => set('category', c.slug)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${category === c.slug ? 'bg-violet-600/20 text-violet-300 font-semibold border border-violet-500/30' : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'}`}>
                    <span className="truncate">{c.name}</span>
                    {typeof c.product_count === 'number' && (
                      <span className="font-mono text-[11px] text-slate-500">{c.product_count}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-5">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">Product Type</p>
              <div className="space-y-1">
                {[['', 'All Types'], ['game_key', 'Game Key'], ['account', 'Game Account']].map(([val, label]) => (
                  <button key={val} onClick={() => set('type', val)}
                    className={`block w-full rounded-xl px-3 py-2 text-left text-sm transition ${type === val ? 'bg-violet-600/20 text-violet-300 font-semibold border border-violet-500/30' : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-5">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">Price Range (USD)</p>
              <div className="flex items-center gap-2">
                <input type="number" min="0" placeholder="Min" value={minPrice}
                  onChange={(e) => set('min', e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-slate-200 outline-none focus:border-violet-500" />
                <span className="text-slate-600">–</span>
                <input type="number" min="0" placeholder="Max" value={maxPrice}
                  onChange={(e) => set('max', e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-slate-200 outline-none focus:border-violet-500" />
              </div>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">
          <div className="mb-5 hidden items-center justify-between lg:flex">
            <p className="text-sm text-slate-400">
              Showing <span className="font-semibold text-slate-200">{products.length}</span> of{' '}
              <span className="font-semibold text-slate-200">{total}</span> title{total !== 1 ? 's' : ''}
            </p>
            <select value={sort} onChange={(e) => set('sort', e.target.value)}
              className="rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-sm text-slate-200 outline-none focus:border-violet-500">
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <ProductGrid products={products} loading={loading} cols={3} emptyMessage="No matching games found." />

          {total > 20 && (
            <div className="mt-8 flex justify-center gap-3">
              <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 hover:border-violet-500/50 disabled:opacity-30 transition">
                ← Prev
              </button>
              <span className="self-center text-sm text-slate-400">
                Page <span className="font-semibold text-slate-200">{page}</span> of {Math.ceil(total / 20)}
              </span>
              <button disabled={page * 20 >= total} onClick={() => setPage((p) => p + 1)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 hover:border-violet-500/50 disabled:opacity-30 transition">
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}
