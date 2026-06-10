import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useWishlist } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";
import { products } from "@/lib/products";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const count = useWishlist((s) => s.ids.length);
  const wishlistIds = useWishlist((s) => s.ids);
  const wishlist = useWishlist();
  const { user, profile, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 30);
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
      window.addEventListener("keydown", onKey);
      return () => {
        clearTimeout(t);
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [searchOpen]);

  const suggestions = q
    ? products
        .filter((p) => (p.title + " " + p.brand + " " + p.model).toLowerCase().includes(q.toLowerCase()))
        .slice(0, 6)
    : [];

  const cartItems = products.filter((p) => wishlistIds.includes(p.id));

  function submitSearch(e?: React.FormEvent) {
    e?.preventDefault();
    const term = q.trim();
    setSearchOpen(false);
    navigate({ to: "/shop", search: term ? { q: term } : undefined });
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3 glass-strong border-b border-white/5" : "py-6"
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="size-8 rounded-sm bg-gradient-to-br from-[var(--violet)] to-[var(--violet-glow)] grid place-items-center group-hover:rotate-12 transition-transform">
              <span className="font-display text-black text-lg leading-none">V</span>
            </div>
            <div className="leading-none">
              <div className="font-display tracking-[0.18em] text-lg">VELOCITY</div>
              <div className="text-[10px] text-muted-foreground tracking-[0.3em] -mt-0.5">POSTERS</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-10 text-sm tracking-[0.25em] uppercase">
            <Link to="/" className="text-foreground/80 hover:text-foreground transition" activeProps={{ className: "text-foreground" }}>Home</Link>
            <Link to="/shop" className="text-foreground/80 hover:text-foreground transition" activeProps={{ className: "text-foreground" }}>Shop</Link>
            <a href="/#collection" className="text-foreground/80 hover:text-foreground transition">Collection</a>
            <a href="/#story" className="text-foreground/80 hover:text-foreground transition">Story</a>
          </nav>

          <div className="flex items-center gap-2">
            {profile && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-[10px] tracking-[0.3em] uppercase text-[var(--violet-glow)]">
                <span className="size-1.5 rounded-full bg-[var(--violet-glow)]" />
                {profile.loyaltyPoints} pts
              </div>
            )}
            <button
              onClick={() => setSearchOpen(true)}
              className="size-10 grid place-items-center rounded-full hover:bg-white/5 transition"
              aria-label="Search"
            >
              <Search className="size-4" />
            </button>
            <Link to="/shop" className="size-10 grid place-items-center rounded-full hover:bg-white/5 transition relative" aria-label="Wishlist">
              <Heart className="size-4" />
              {count > 0 && (
                <span className="absolute top-1 right-1 size-4 rounded-full bg-[var(--violet)] text-[10px] grid place-items-center">{count}</span>
              )}
            </Link>
            <div className="relative">
              <button
                onClick={() => setCartOpen((v) => !v)}
                className="size-10 grid place-items-center rounded-full hover:bg-white/5 transition relative"
                aria-label="Cart"
              >
                <ShoppingBag className="size-4" />
                {cartItems.length > 0 && (
                  <span className="absolute top-1 right-1 size-4 rounded-full bg-[var(--violet-glow)] text-black text-[10px] grid place-items-center font-bold">
                    {cartItems.length}
                  </span>
                )}
              </button>
              {cartOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setCartOpen(false)} />
                  <div className="absolute right-0 mt-2 w-80 glass-strong rounded-xl p-4 z-50 max-h-[70vh] overflow-auto">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Your Cart</div>
                      <button onClick={() => setCartOpen(false)} aria-label="Close" className="text-muted-foreground hover:text-foreground">
                        <X className="size-4" />
                      </button>
                    </div>
                    {cartItems.length === 0 ? (
                      <div className="text-center py-6">
                        <ShoppingBag className="size-8 mx-auto text-muted-foreground/50" />
                        <div className="mt-3 text-sm">Your cart is empty</div>
                        <Link
                          to="/shop"
                          onClick={() => setCartOpen(false)}
                          className="mt-4 inline-block bg-[var(--violet)] hover:bg-[var(--violet-glow)] transition text-white px-5 py-2 rounded-full text-[10px] tracking-[0.3em] uppercase"
                        >
                          Browse shop
                        </Link>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-3">
                          {cartItems.map((p) => (
                            <div key={p.id} className="flex items-center gap-3">
                              <img src={p.image} alt={p.title} className="size-14 rounded object-cover" />
                              <div className="flex-1 min-w-0">
                                <Link
                                  to="/products/$slug"
                                  params={{ slug: p.id }}
                                  onClick={() => setCartOpen(false)}
                                  className="text-sm truncate block hover:text-[var(--violet-glow)]"
                                >
                                  {p.title}
                                </Link>
                                <div className="text-[10px] text-muted-foreground tracking-widest uppercase">{p.brand}</div>
                              </div>
                              <button
                                onClick={() => wishlist.toggle(p.id)}
                                aria-label="Remove"
                                className="text-muted-foreground hover:text-red-400 text-xs"
                              >
                                <X className="size-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <Link
                          to="/shop"
                          onClick={() => setCartOpen(false)}
                          className="mt-4 block text-center bg-[var(--violet)] hover:bg-[var(--violet-glow)] transition text-white px-5 py-2.5 rounded-full text-[10px] tracking-[0.3em] uppercase"
                        >
                          Continue shopping
                        </Link>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="size-10 grid place-items-center rounded-full hover:bg-white/5 transition"
                  aria-label="Account"
                >
                  <User className="size-4" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-56 glass-strong rounded-xl p-3 text-sm">
                    <div className="px-2 py-1.5">
                      <div className="text-xs text-muted-foreground tracking-widest uppercase">Signed in</div>
                      <div className="truncate">{user.email}</div>
                      <div className="mt-2 text-[var(--violet-glow)] text-xs tracking-[0.3em] uppercase">
                        {profile?.loyaltyPoints ?? 0} loyalty pts
                      </div>
                    </div>
                    <button
                      onClick={() => { setMenuOpen(false); signOut(); }}
                      className="mt-2 w-full text-left px-2 py-1.5 rounded hover:bg-white/5 text-xs tracking-[0.3em] uppercase"
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/auth"
                className="ml-1 hidden sm:inline-flex px-4 py-2 rounded-full border border-white/15 hover:border-[var(--violet-glow)] hover:text-[var(--violet-glow)] transition text-[10px] tracking-[0.3em] uppercase"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md flex items-start justify-center pt-28 px-6" onClick={() => setSearchOpen(false)}>
          <form
            onSubmit={submitSearch}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-strong rounded-2xl p-2 flex items-center gap-2"
          >
            <Search className="size-5 ml-3 text-muted-foreground" />
            <input
              ref={searchInputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search posters, brands, models…"
              className="flex-1 bg-transparent outline-none px-2 py-3 text-base"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="size-9 grid place-items-center rounded-full hover:bg-white/5 transition"
              aria-label="Close search"
            >
              <X className="size-4" />
            </button>
          </form>
          {suggestions.length > 0 && (
            <div className="absolute top-44 left-1/2 -translate-x-1/2 w-full max-w-2xl glass-strong rounded-2xl p-2 mt-2" onClick={(e) => e.stopPropagation()}>
              {suggestions.map((p) => (
                <Link
                  key={p.id}
                  to="/products/$slug"
                  params={{ slug: p.id }}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition"
                >
                  <img src={p.image} alt={p.title} className="size-10 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm truncate">{p.title}</div>
                    <div className="text-[10px] text-muted-foreground tracking-widest uppercase">{p.brand} · {p.model}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
