export default function PriceTag({ price, compareAt, currency = 'USD', size = 'md' }) {
  const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(n)
  const priceClass = size === 'lg' ? 'text-3xl font-extrabold' : 'text-lg font-bold'
  return (
    <span className="inline-flex items-baseline gap-2 flex-wrap">
      <span className={`font-mono ${priceClass} text-slate-100 tracking-tight`}>{fmt(price)}</span>
      {compareAt && compareAt > price && (
        <span className="font-mono text-xs text-slate-500 line-through">{fmt(compareAt)}</span>
      )}
    </span>
  )
}
