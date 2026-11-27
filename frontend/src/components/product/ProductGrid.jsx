import ProductCard from './ProductCard'

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-slate-800/70" />
      <div className="p-4 space-y-3">
        <div className="flex gap-2">
          <div className="h-5 w-16 rounded-full bg-slate-800" />
          <div className="h-5 w-20 rounded-full bg-slate-800" />
        </div>
        <div className="h-4 w-4/5 rounded bg-slate-800" />
        <div className="h-3 w-1/2 rounded bg-slate-800" />
        <div className="pt-2 border-t border-slate-800/60 flex justify-between items-center">
          <div className="h-6 w-16 rounded bg-slate-800" />
          <div className="h-8 w-8 rounded-xl bg-slate-800" />
        </div>
      </div>
    </div>
  )
}

export default function ProductGrid({ products, loading, cols = 4, emptyMessage = 'No products found.' }) {
  const gridClass = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }[cols] || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'

  if (loading) {
    return (
      <div className={`grid gap-5 ${gridClass}`}>
        {Array.from({ length: cols === 3 ? 6 : 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (!products?.length) {
    return (
      <div className="rounded-2xl border border-slate-800/80 bg-slate-900/30 py-16 px-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-500">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <p className="text-sm font-medium text-slate-300">{emptyMessage}</p>
        <p className="mt-1 text-xs text-slate-500">Try adjusting your filters or browse another category.</p>
      </div>
    )
  }

  return (
    <div className={`grid gap-5 ${gridClass}`}>
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
