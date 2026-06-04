import { Link } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useWishlist } from "@/lib/store";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const count = useWishlist((s) => s.ids.length);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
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
          <button className="size-10 grid place-items-center rounded-full hover:bg-white/5 transition" aria-label="Search">
            <Search className="size-4" />
          </button>
          <Link to="/shop" className="size-10 grid place-items-center rounded-full hover:bg-white/5 transition relative" aria-label="Wishlist">
            <Heart className="size-4" />
            {count > 0 && (
              <span className="absolute top-1 right-1 size-4 rounded-full bg-[var(--violet)] text-[10px] grid place-items-center">{count}</span>
            )}
          </Link>
          <button className="size-10 grid place-items-center rounded-full hover:bg-white/5 transition relative" aria-label="Cart">
            <ShoppingBag className="size-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
