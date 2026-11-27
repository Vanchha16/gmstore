import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/[0.08] bg-slate-950/90">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="inline-flex items-center" aria-label="GM Store Home">
              <img
                src="/logo-full.png"
                alt="GM Store — Game Keys & Accounts"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-3 max-w-sm text-xs text-slate-400 leading-relaxed">
              Verified game accounts, official Steam & PC activation keys, and instant encrypted delivery powered by Bakong KHQR and Store Wallet.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Bakong KHQR
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                Store Wallet
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Instant Key Vault
              </span>
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Catalog</p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/search" className="hover:text-violet-300 transition">All Games</Link></li>
              <li><Link to="/best-sale" className="hover:text-violet-300 transition">Best Sale</Link></li>
              <li><Link to="/coming-soon" className="hover:text-violet-300 transition">Coming Soon</Link></li>
              <li><Link to="/sold-out" className="hover:text-violet-300 transition">Sold Out</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Account</p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/account/profile" className="hover:text-violet-300 transition">Profile</Link></li>
              <li><Link to="/account/wallet" className="hover:text-violet-300 transition">My Wallet</Link></li>
              <li><Link to="/account/history" className="hover:text-violet-300 transition">Purchase History</Link></li>
              <li><Link to="/account/favorites" className="hover:text-violet-300 transition">Favorites</Link></li>
              <li><Link to="/account/preorders" className="hover:text-violet-300 transition">Pre-orders</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Support</p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/contact" className="hover:text-violet-300 transition">Contact Us</Link></li>
              <li><Link to="/search?type=game_key" className="hover:text-violet-300 transition">Game Keys</Link></li>
              <li><Link to="/search?type=account" className="hover:text-violet-300 transition">Game Accounts</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} GM Store. All rights reserved.</p>
          <p>Encrypted digital vault • Instant automated delivery</p>
        </div>
      </div>
    </footer>
  )
}
