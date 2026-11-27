import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import TypeBadge from './TypeBadge'
import PriceTag from './PriceTag'

export default function ProductCard({ product }) {
  const primary = product.images?.find((i) => i.is_primary) || product.images?.[0]
  const discountPct =
    product.compare_at_price && product.compare_at_price > product.price
      ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
      : 0

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group premium-card flex flex-col rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden hover:border-violet-500/50 h-full"
    >
      {/* Cover Image Container (4:3 Aspect Ratio) */}
      <div className="relative w-full aspect-[4/3] bg-slate-800 overflow-hidden">
        {primary ? (
          <img
            src={primary.url}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-slate-800 text-slate-600">
            <svg className="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        )}

        {/* Top overlay pills */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          {product.category?.name ? (
            <span className="rounded-lg bg-slate-950/85 backdrop-blur-sm border border-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-200 truncate max-w-[65%]">
              {product.category.name}
            </span>
          ) : (
            <span />
          )}

          {discountPct > 0 && (
            <span className="rounded-lg bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
              -{discountPct}%
            </span>
          )}
        </div>

        {/* Bottom-left delivery speed pill */}
        {product.delivery_time && (
          <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 rounded-md bg-slate-950/85 backdrop-blur-sm border border-white/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="truncate max-w-[150px]">{product.delivery_time}</span>
          </div>
        )}
      </div>

      {/* Info Content Section */}
      <div className="flex flex-col gap-2.5 p-4 flex-grow">
        {/* Badges Row */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <StatusBadge product={product} />
          <TypeBadge type={product.product_type} />
        </div>

        {/* Product Title */}
        <h3 className="font-semibold text-[15px] leading-snug text-slate-100 line-clamp-2 group-hover:text-violet-300 transition-colors">
          {product.title}
        </h3>

        {/* Rating & Sales metadata */}
        {(product.rating_count > 0 || product.sold_count > 0) && (
          <div className="flex items-center gap-3 text-xs text-slate-400">
            {product.rating_count > 0 && (
              <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
                <span>★</span>
                <span className="text-slate-200">{Number(product.rating_avg).toFixed(1)}</span>
                <span className="text-slate-500">({product.rating_count})</span>
              </span>
            )}
            {product.sold_count > 0 && (
              <span className="text-slate-500 font-medium">{product.sold_count} sold</span>
            )}
          </div>
        )}

        <div className="flex-grow" />

        {/* Price & Action Footer */}
        <div className="mt-1 flex items-center justify-between border-t border-slate-800 pt-3">
          <PriceTag
            price={product.price}
            compareAt={product.compare_at_price}
            currency={product.currency}
          />
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800 bg-slate-950 text-slate-400 group-hover:border-violet-500/40 group-hover:bg-violet-600/20 group-hover:text-violet-300 transition-colors">
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}
