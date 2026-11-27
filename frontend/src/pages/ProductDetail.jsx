import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom'
import { getProduct, addFavorite, removeFavorite, getUserFavorites, addPreorder, getProductReviews, addProductReview } from '../api/endpoints'
import StatusBadge from '../components/product/StatusBadge'
import TypeBadge from '../components/product/TypeBadge'
import PriceTag from '../components/product/PriceTag'
import Container from '../components/layout/Container'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

const MAX_ON_DEMAND_QTY = 10 // keep in sync with backend blueprints/cart.py

function RulesSection({ rules }) {
  return (
    <div className="rounded-2xl border border-amber-500/20 overflow-hidden bg-slate-900/40">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-amber-500/15 bg-amber-500/5 text-sm font-semibold text-amber-200">
        <svg className="h-4 w-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Product Rules & Terms
      </div>
      <div className="px-4 py-3.5">
        <p className="whitespace-pre-wrap text-sm text-slate-300 leading-relaxed">{rules}</p>
      </div>
    </div>
  )
}

function RatingInput({ value, onChange }) {
  const [hover, setHover] = useState(0)
  return (
    <div className="flex gap-1 text-2xl">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          type="button"
          key={star}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className={`transition-colors cursor-pointer ${(hover || value) >= star ? 'text-amber-400' : 'text-slate-700'}`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const { user } = useAuth()
  const { addToCart } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImg, setActiveImg] = useState(0)

  const [qty, setQty] = useState(1)
  const [isFavorited, setIsFavorited] = useState(false)
  const [favLoading, setFavLoading] = useState(false)
  const [adding, setAdding] = useState(false)
  const [preordering, setPreordering] = useState(false)

  const [reviews, setReviews] = useState([])
  const [loadingReviews, setLoadingReviews] = useState(false)
  const [ratingInput, setRatingInput] = useState(5)
  const [commentInput, setCommentInput] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [reviewError, setReviewError] = useState('')
  const [reviewSuccess, setReviewSuccess] = useState(false)

  const loadReviews = (prodId) => {
    setLoadingReviews(true)
    getProductReviews(prodId)
      .then(({ data }) => setReviews(data.items || []))
      .catch(console.error)
      .finally(() => setLoadingReviews(false))
  }

  useEffect(() => {
    setLoading(true)
    getProduct(slug)
      .then(({ data }) => {
        setProduct(data)
        setActiveImg(0)
        loadReviews(data.id)
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false))
  }, [slug])

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    setReviewError('')
    setSubmitting(true)
    try {
      await addProductReview(product.id, { rating: ratingInput, comment: commentInput })
      setReviewSuccess(true)
      toast('Review submitted successfully!', 'success')
      loadReviews(product.id)
      getProduct(slug)
        .then(({ data }) => setProduct(data))
        .catch(console.error)
    } catch (err) {
      setReviewError(err.response?.data?.error || err.message || 'Failed to submit review.')
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    if (product && location.hash === '#write-review') {
      setTimeout(() => {
        const el = document.getElementById('write-review')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    }
  }, [product, location.hash])

  useEffect(() => {
    if (user && product) {
      getUserFavorites()
        .then(({ data }) => {
          setIsFavorited(data.some((f) => f.product_id === product.id))
        })
        .catch(console.error)
    }
  }, [user, product])

  const handleAddToCart = async () => {
    if (!user) { navigate('/login'); return }
    setAdding(true)
    try {
      await addToCart(product.id, qty)
      toast(`${qty} item${qty > 1 ? 's' : ''} added to cart!`, 'success')
    } catch (err) {
      toast(err.message, 'error')
    } finally {
      setAdding(false)
    }
  }

  const handlePreorder = async () => {
    if (!user) { navigate('/login'); return }
    setPreordering(true)
    try {
      const { data } = await addPreorder(product.id)
      toast(data.message || "Pre-order placed! We'll notify you when it's available.", 'success')
    } catch (err) {
      toast(err.response?.data?.error || err.message, 'error')
    } finally {
      setPreordering(false)
    }
  }

  const handleToggleFavorite = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    setFavLoading(true)
    try {
      if (isFavorited) {
        await removeFavorite(product.id)
        setIsFavorited(false)
        toast('Removed from favorites', 'info')
      } else {
        await addFavorite(product.id)
        setIsFavorited(true)
        toast('Added to favorites', 'success')
      }
    } catch (err) {
      toast(err.response?.data?.error || err.message, 'error')
    } finally {
      setFavLoading(false)
    }
  }

  if (loading) {
    return (
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 animate-pulse">
          <div className="aspect-[4/3] rounded-3xl bg-slate-800/80" />
          <div className="space-y-4">
            <div className="h-4 w-24 rounded bg-slate-800" />
            <div className="h-9 w-3/4 rounded bg-slate-800" />
            <div className="h-16 w-full rounded-2xl bg-slate-800" />
            <div className="h-32 w-full rounded-2xl bg-slate-800" />
          </div>
        </div>
      </Container>
    )
  }

  if (!product) {
    return (
      <Container>
        <div className="py-20 text-center">
          <p className="text-lg font-semibold text-slate-300">Product not found.</p>
          <div className="mt-4">
            <Link to="/" className="text-sm font-semibold text-violet-400 hover:text-violet-300">← Back to store</Link>
          </div>
        </div>
      </Container>
    )
  }

  const images = product.images || []
  const currentImg = images[activeImg]
  const discountPct =
    product.compare_at_price && product.compare_at_price > product.price
      ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
      : 0

  return (
    <Container>
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-400" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-violet-300 transition">Home</Link>
        <span>/</span>
        {product.category ? (
          <>
            <Link to={`/search?category=${product.category.slug}`} className="hover:text-violet-300 transition">
              {product.category.name}
            </Link>
            <span>/</span>
          </>
        ) : (
          <>
            <Link to="/search" className="hover:text-violet-300 transition">Catalog</Link>
            <span>/</span>
          </>
        )}
        <span className="text-slate-200 font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Images */}
        <div>
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-slate-900 aspect-[4/3] shadow-2xl shadow-violet-950/20">
            {currentImg ? (
              <img src={currentImg.url} alt={product.title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-600 text-sm">No image</div>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button key={img.id} onClick={() => setActiveImg(i)}
                  className={`h-16 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition ${i === activeImg ? 'border-violet-500 ring-2 ring-violet-500/30' : 'border-slate-800 hover:border-slate-700'}`}>
                  <img src={img.url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-5">
          <div>
            {product.category?.name && (
              <Link
                to={`/search?category=${product.category.slug}`}
                className="mb-1.5 inline-block text-xs font-bold uppercase tracking-widest text-violet-400 hover:text-violet-300 transition"
              >
                {product.category.name}
              </Link>
            )}
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-100">{product.title}</h1>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <TypeBadge type={product.product_type} size="md" />
              <StatusBadge product={product} />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-slate-900/60 p-4">
            <div className="flex items-center gap-3">
              <PriceTag price={product.price} compareAt={product.compare_at_price} currency={product.currency} size="lg" />
              {discountPct > 0 && (
                <span className="rounded-lg bg-rose-500/20 border border-rose-500/30 px-2 py-0.5 text-xs font-bold text-rose-300">
                  -{discountPct}%
                </span>
              )}
            </div>
            {(product.rating_count > 0 || product.sold_count > 0) && (
              <div className="flex items-center gap-3 text-xs text-slate-400">
                {product.rating_count > 0 && (
                  <span className="flex items-center gap-1 font-semibold text-amber-400">
                    ★ {Number(product.rating_avg).toFixed(1)}
                    <span className="text-slate-500 font-normal">({product.rating_count})</span>
                  </span>
                )}
                {product.sold_count > 0 && (
                  <span className="rounded-lg bg-slate-800/80 px-2.5 py-1 font-medium text-slate-300">
                    {product.sold_count} sold
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 text-sm">
            {product.status === 'coming_soon' ? (
              <p className="text-amber-300">
                This product is coming soon.{product.release_date && ` Expected: ${new Date(product.release_date).toLocaleDateString()}`}
              </p>
            ) : product.is_available ? (
              <p className="text-emerald-400 font-medium">✓ Available for Checkout</p>
            ) : (
              <p className="text-red-400 font-medium">Currently Sold Out</p>
            )}
          </div>

          {/* Delivery time badge */}
          {product.delivery_time && (
            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5">
              <svg className="h-4 w-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-sm text-emerald-300 font-medium">Delivery: {product.delivery_time}</span>
            </div>
          )}

          {product.description && (
            <div>
              <h2 className="mb-2 font-semibold text-slate-200">Overview</h2>
              <p className="whitespace-pre-wrap text-sm text-slate-400 leading-relaxed">{product.description}</p>
            </div>
          )}

          {product.rules && <RulesSection rules={product.rules} />}

          <div className="flex gap-3 pt-1">
            {product.status === 'active' && product.is_available && (
              <>
                <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    className="w-10 text-lg text-slate-400 hover:text-slate-100 disabled:opacity-30 transition"
                  >−</button>
                  <span className="w-8 text-center font-mono text-sm font-semibold text-slate-100">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(MAX_ON_DEMAND_QTY, q + 1))}
                    disabled={qty >= MAX_ON_DEMAND_QTY}
                    className="w-10 text-lg text-slate-400 hover:text-slate-100 disabled:opacity-30 transition"
                  >+</button>
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={adding}
                  className="sheen-btn flex-1 rounded-xl bg-violet-600 py-3 font-semibold text-white hover:bg-violet-500 transition disabled:opacity-50"
                >
                  {adding ? 'Adding…' : 'Add to Cart'}
                </button>
              </>
            )}
            {product.status === 'active' && !product.is_available && (
              <button
                disabled={true}
                className="flex-1 rounded-xl border border-slate-700 py-3 font-semibold text-slate-500 bg-slate-900/30 cursor-not-allowed transition"
              >
                Sold Out
              </button>
            )}
            {product.status === 'coming_soon' && (
              <button
                onClick={handlePreorder}
                disabled={preordering}
                className="sheen-btn flex-1 rounded-xl border border-amber-500/40 bg-amber-500/15 py-3 font-semibold text-amber-300 hover:bg-amber-500/25 transition disabled:opacity-50"
              >
                {preordering ? 'Placing Pre-order…' : 'Pre-order & Notify Me'}
              </button>
            )}

            <button
              onClick={handleToggleFavorite}
              disabled={favLoading}
              className={`rounded-xl border px-4 py-3 transition ${
                isFavorited
                  ? 'border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500/20'
                  : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
              title={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
              aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {isFavorited ? (
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 border-t border-slate-800 pt-10">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Review Form & Summary */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-100">Customer Reviews</h2>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-3xl font-extrabold text-slate-100">
                  {product.rating_avg ? parseFloat(product.rating_avg).toFixed(2) : '0.00'}
                </span>
                <div>
                  <div className="flex text-amber-400 text-sm">
                    {Array.from({ length: 5 }).map((_, idx) => {
                      const starRating = Math.round(product.rating_avg || 0)
                      return (
                        <span key={idx} className="transition-colors">
                          {idx < starRating ? '★' : '☆'}
                        </span>
                      )
                    })}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">Based on {product.rating_count} review{product.rating_count !== 1 ? 's' : ''}</p>
                </div>
              </div>
            </div>

            <div id="write-review" className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-sm">
              <h3 className="text-sm font-bold text-slate-200 mb-4">Write a Review</h3>
              {reviewSuccess ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-400">
                  Thank you for your feedback! Your review has been submitted successfully.
                </div>
              ) : !user ? (
                <p className="text-xs text-slate-400">
                  Please <Link to="/login" className="text-violet-400 hover:underline">sign in</Link> to share your experience with this product.
                </p>
              ) : reviews.some((r) => r.user_id === user.id) ? (
                <p className="text-xs text-slate-400">
                  You have already submitted a review for this product. Thank you!
                </p>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  {reviewError && (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
                      {reviewError}
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Rating</label>
                    <RatingInput value={ratingInput} onChange={setRatingInput} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Your Review</label>
                    <textarea
                      required
                      rows={4}
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      placeholder="Tell us what you think of this product..."
                      className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-xs text-slate-200 placeholder-slate-600 outline-none focus:border-violet-500 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-violet-600 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 transition disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? 'Submitting…' : 'Submit Review'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-semibold text-slate-200">Reviews History</h3>
            {loadingReviews ? (
              <div className="flex py-8 justify-center">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
              </div>
            ) : reviews.length === 0 ? (
              <div className="rounded-2xl border border-slate-800/80 bg-slate-900/20 py-10 text-center text-sm text-slate-500">
                There are no reviews for this product yet.
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((r) => (
                  <div key={r.id} className="rounded-2xl border border-slate-800 bg-slate-900/30 p-5">
                    <div className="flex justify-between items-start flex-wrap gap-2 mb-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600/20 border border-violet-500/30 text-xs font-bold text-violet-300 uppercase">
                          {(r.user_name || 'U')[0]}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-200">{r.user_name}</p>
                          <div className="flex text-amber-400 text-xs mt-0.5">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <span key={idx}>
                                {idx < r.rating ? '★' : '☆'}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {r.is_verified_purchase && (
                          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                            ✓ Verified Purchase
                          </span>
                        )}
                        <span className="text-[10px] text-slate-500">
                          {new Date(r.created_at + 'Z').toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Container>
  )
}
