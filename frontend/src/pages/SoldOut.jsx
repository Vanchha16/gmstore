import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSoldOut } from '../api/endpoints'
import ProductGrid from '../components/product/ProductGrid'
import Container from '../components/layout/Container'

export default function SoldOut() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSoldOut().then(({ data }) => setProducts(data)).finally(() => setLoading(false))
  }, [])

  return (
    <Container>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 border border-red-500/30 px-3 py-0.5 text-[11px] font-semibold text-red-300">
            Archive & Restocking
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100">Sold Out</h1>
          <p className="mt-1 text-sm text-slate-400">Rare items currently out of stock. Need one sourced? Reach out via Live Support.</p>
        </div>
        <Link to="/contact" className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-violet-500/50 transition">
          Request Restock →
        </Link>
      </div>
      <ProductGrid products={products} loading={loading} emptyMessage="All catalog items are currently available!" />
    </Container>
  )
}
