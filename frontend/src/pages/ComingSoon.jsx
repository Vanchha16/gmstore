import { useEffect, useState } from 'react'
import { getComingSoon } from '../api/endpoints'
import ProductGrid from '../components/product/ProductGrid'
import Container from '../components/layout/Container'

export default function ComingSoon() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getComingSoon().then(({ data }) => setProducts(data)).finally(() => setLoading(false))
  }, [])

  return (
    <Container>
      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-0.5 text-[11px] font-semibold text-amber-300">
          Upcoming Releases
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100">Coming Soon</h1>
        <p className="mt-1 text-sm text-slate-400">Pre-order upcoming titles and get notified by email the moment keys unlock.</p>
      </div>
      <ProductGrid products={products} loading={loading} emptyMessage="No upcoming releases scheduled right now." />
    </Container>
  )
}
