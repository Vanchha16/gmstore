import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBestSale } from '../api/endpoints'
import ProductGrid from '../components/product/ProductGrid'
import Container from '../components/layout/Container'

export default function BestSale() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getBestSale().then(({ data }) => setProducts(data)).finally(() => setLoading(false))
  }, [])

  return (
    <Container>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 px-3 py-0.5 text-[11px] font-semibold text-violet-300">
            Top Rated & Popular
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100">Best Sale</h1>
          <p className="mt-1 text-sm text-slate-400">Most popular keys and accounts verified by our community.</p>
        </div>
        <Link to="/search" className="text-xs font-semibold text-violet-300 hover:text-violet-200 transition">
          Browse all {products.length ? `(${products.length} featured)` : ''} →
        </Link>
      </div>
      <ProductGrid products={products} loading={loading} emptyMessage="No featured deals yet." />
    </Container>
  )
}
