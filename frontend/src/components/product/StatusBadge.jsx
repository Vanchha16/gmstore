export default function StatusBadge({ product }) {
  const { status, is_available } = product

  if (status === 'coming_soon') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
        Coming Soon
      </span>
    )
  }
  if (status === 'active' && !is_available) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-red-300">
        <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
        Sold Out
      </span>
    )
  }
  if (product.is_featured || product.sold_count > 0) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-violet-300">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
        Best Sale
      </span>
    )
  }
  if (status === 'active' && is_available) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Available
      </span>
    )
  }
  return null
}
