import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getBestSale, getComingSoon, getProducts, getCategories } from '../api/endpoints'
import ProductGrid from '../components/product/ProductGrid'
import Container from '../components/layout/Container'

const CATEGORY_META = {
  'pubg-mobile': { tag: 'Battle Royale', dot: 'bg-amber-400', text: 'text-amber-400' },
  'fps-tactical': { tag: 'Competitive FPS', dot: 'bg-rose-400', text: 'text-rose-400' },
  'moba-mobile': { tag: 'Mobile Arena', dot: 'bg-violet-400', text: 'text-violet-400' },
  'action-rpg': { tag: 'Open World & RPG', dot: 'bg-emerald-400', text: 'text-emerald-400' },
  'steam-pc-keys': { tag: 'PC & Steam Keys', dot: 'bg-sky-400', text: 'text-sky-400' },
  'sports-racing': { tag: 'Sports & Racing', dot: 'bg-cyan-400', text: 'text-cyan-400' },
}

function Section({ title, subtitle, icon, link, linkLabel = 'View all', rightSlot, children }) {
  return (
    <section className="mb-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-100 flex items-center gap-2.5">
            {icon}
            <span>{title}</span>
          </h2>
          {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-3">
          {rightSlot}
          {link && (
            <Link
              to={link}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-violet-500/40 hover:text-violet-300 transition"
            >
              <span>{linkLabel}</span>
              <span>→</span>
            </Link>
          )}
        </div>
      </div>
      {children}
    </section>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [heroSearch, setHeroSearch] = useState('')
  const [bestSale, setBestSale] = useState([])
  const [comingSoon, setComingSoon] = useState([])
  const [allCatalog, setAllCatalog] = useState([])
  const [categories, setCategories] = useState([])
  const [catalogTab, setCatalogTab] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getBestSale(),
      getComingSoon(),
      getProducts({ limit: 12, sort: 'newest' }),
      getCategories(),
    ])
      .then(([bs, cs, np, cats]) => {
        setBestSale(bs.data.slice(0, 8))
        setComingSoon(cs.data.slice(0, 4))
        setAllCatalog(np.data.items || [])
        setCategories((cats.data || []).filter((c) => (c.product_count ?? 1) > 0))
      })
      .finally(() => setLoading(false))
  }, [])

  const spotlight = bestSale[0] || allCatalog[0]
  const spotlightImg = spotlight?.images?.find((i) => i.is_primary)?.url || spotlight?.images?.[0]?.url

  const filteredCatalog = allCatalog
    .filter((p) => (catalogTab === 'all' ? true : p.product_type === catalogTab))
    .slice(0, 8)

  const handleHeroSearch = (e) => {
    e.preventDefault()
    navigate(heroSearch.trim() ? `/search?q=${encodeURIComponent(heroSearch.trim())}` : '/search')
  }

  return (
    <>
      {/* Clean Solid Hero Section */}
      <section className="border-b border-slate-800/80 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & Search CTA */}
            <div className="min-w-0 lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3.5 py-1 text-xs font-medium text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Verified Digital Vault • Bakong KHQR & Store Wallet
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-[52px] leading-[1.1]">
                Instant Game Keys &{' '}
                <span className="text-violet-400">Verified Accounts</span>
              </h1>

              <p className="max-w-xl text-base text-slate-400 leading-relaxed">
                Shop curated Steam & PC activation keys, Valorant & Mobile Legends accounts, and upcoming releases — encrypted at rest and delivered straight to your vault after payment.
              </p>

              {/* Hero Search Form */}
              <form onSubmit={handleHeroSearch} className="flex flex-col sm:flex-row gap-2.5 max-w-xl">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Search Elden Ring, Valorant, CS2, Minecraft..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 pl-10 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
                  />
                  <svg className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <button
                  type="submit"
                  className="sheen-btn rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500 transition"
                >
                  Explore Games
                </button>
              </form>

              {/* Quick Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-medium text-slate-500 mr-1">Quick links:</span>
                {[
                  { label: 'All Games', to: '/search' },
                  { label: 'Steam & PC Keys', to: '/search?type=game_key' },
                  { label: 'Game Accounts', to: '/search?type=account' },
                  { label: 'Best Deals', to: '/best-sale' },
                  { label: 'Coming Soon', to: '/coming-soon' },
                ].map((chip) => (
                  <Link
                    key={chip.label}
                    to={chip.to}
                    className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-violet-500/40 hover:text-violet-300 transition"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Featured Spotlight Card (clean flat card, no gradient overlay) */}
            <div className="min-w-0 lg:col-span-5">
              {spotlight ? (
                <Link
                  to={`/products/${spotlight.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 hover:border-violet-500/50 transition-colors"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-800">
                    {spotlightImg ? (
                      <img
                        src={spotlightImg}
                        alt={spotlight.title}
                        className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : (
                      <div className="h-full w-full bg-slate-800" />
                    )}
                    <div className="absolute top-3 left-3">
                      <span className="rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                        Featured Deal
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-4 border-t border-slate-800">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-400">
                        {spotlight.category?.name || 'Featured Game'}
                      </p>
                      <h2 className="mt-0.5 text-base font-bold text-slate-100 truncate group-hover:text-violet-300 transition-colors">
                        {spotlight.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {spotlight.delivery_time || 'Instant Delivery'}
                      </p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="font-mono text-xl font-extrabold text-emerald-400">
                        ${Number(spotlight.price).toFixed(2)}
                      </p>
                      <span className="text-xs font-medium text-slate-400 group-hover:text-violet-300">
                        View →
                      </span>
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="aspect-[4/3] rounded-2xl border border-slate-800 bg-slate-900 animate-pulse" />
              )}
            </div>
          </div>
        </div>
      </section>

      <Container className="py-12">
        {/* Browse by Category */}
        {categories.length > 0 && (
          <Section
            title="Browse by Category"
            subtitle="Jump straight into your favorite genre or platform"
            link="/search"
            linkLabel="Full Catalog"
            icon={
              <svg className="h-5 w-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            }
          >
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
              {categories.map((cat) => {
                const meta = CATEGORY_META[cat.slug] || {
                  tag: 'Category',
                  dot: 'bg-violet-400',
                  text: 'text-violet-400',
                }
                return (
                  <Link
                    key={cat.id}
                    to={`/search?category=${cat.slug}`}
                    className="group rounded-2xl border border-slate-800 bg-slate-900 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider ${meta.text}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                        {meta.tag}
                      </span>
                      <span className="rounded-md bg-slate-950 border border-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                        {cat.product_count ?? 0}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-slate-100 group-hover:text-violet-300 transition-colors truncate">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-500 group-hover:text-slate-300">
                      Browse titles →
                    </p>
                  </Link>
                )
              })}
            </div>
          </Section>
        )}

        {/* Best Sale */}
        <Section
          title="Best Sale"
          subtitle="Top-selling verified keys and accounts loved by players"
          link="/best-sale"
          icon={
            <svg className="h-5 w-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
            </svg>
          }
        >
          <ProductGrid products={bestSale} loading={loading} cols={4} />
        </Section>

        {/* Explore All Games with Quick Type Tabs */}
        <Section
          title="Explore Game Catalog"
          subtitle="Filter by digital keys or ready-to-play accounts"
          link="/search"
          linkLabel="Filter All"
          icon={
            <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
            </svg>
          }
          rightSlot={
            <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1">
              {[
                { id: 'all', label: 'All' },
                { id: 'game_key', label: 'Game Keys' },
                { id: 'account', label: 'Accounts' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setCatalogTab(t.id)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                    catalogTab === t.id
                      ? 'bg-violet-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          }
        >
          <ProductGrid products={filteredCatalog} loading={loading} cols={4} />
        </Section>

        {/* Coming Soon */}
        {(loading || comingSoon.length > 0) && (
          <Section
            title="Coming Soon"
            subtitle="Reserve your spot and receive an instant email alert on launch"
            link="/coming-soon"
            icon={
              <svg className="h-5 w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          >
            <ProductGrid products={comingSoon} loading={loading} cols={4} />
          </Section>
        )}

        {/* How It Works */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
          <div className="mb-6 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-400">Fast & Secure</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-100">How GM Store Works</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Pick Your Title',
                desc: 'Choose from verified game accounts, Steam & PC activation keys, or pre-order upcoming releases.',
              },
              {
                step: '02',
                title: 'Pay with KHQR or Wallet',
                desc: 'Scan Bakong KHQR from any Cambodian banking app or pay in one click with your Store Wallet.',
              },
              {
                step: '03',
                title: 'Unlock Instant Vault',
                desc: 'Your key or account login is decrypted automatically and delivered straight to Purchase History & email.',
              },
            ].map((s) => (
              <div key={s.step} className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
                <span className="inline-block rounded-lg bg-violet-500/15 border border-violet-500/30 px-2.5 py-1 font-mono text-xs font-bold text-violet-300">
                  STEP {s.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-100">{s.title}</h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </>
  )
}
