import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Search } from "lucide-react";
import { products } from "@/lib/products";
import { useWishlist } from "@/lib/store";
import { bdt, SIZES } from "@/lib/currency";

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop — Velocity Posters" },
      { name: "description", content: "Browse the full Velocity Posters collection. Filter by brand, style, era, and price." },
      { property: "og:title", content: "Shop — Velocity Posters" },
      { property: "og:description", content: "Browse the full Velocity Posters collection." },
      { property: "og:url", content: "https://drive-art-hub.lovable.app/shop" },
    ],
    links: [
      { rel: "canonical", href: "https://drive-art-hub.lovable.app/shop" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Shop — Velocity Posters",
          url: "https://drive-art-hub.lovable.app/shop",
          description: "Browse the full Velocity Posters collection.",
        }),
      },
    ],
  }),
  component: ShopPage,
});

const brands = ["All", ...Array.from(new Set(products.map((p) => p.brand)))];
const styles = ["All", ...Array.from(new Set(products.map((p) => p.style)))];
const sorts = ["Newest", "Price: Low → High", "Price: High → Low", "Popular"] as const;

function ShopPage() {
  const { q: urlQ } = Route.useSearch();
  const [brand, setBrand] = useState("All");
  const [style, setStyle] = useState("All");
  const [query, setQuery] = useState(urlQ ?? "");
  const [sort, setSort] = useState<(typeof sorts)[number]>("Newest");
  const wishlist = useWishlist();

  const list = useMemo(() => {
    let r = products.filter(
      (p) =>
        (brand === "All" || p.brand === brand) &&
        (style === "All" || p.style === style) &&
        (query === "" || (p.title + p.model + p.brand).toLowerCase().includes(query.toLowerCase()))
    );
    if (sort === "Price: Low → High") r = [...r].sort((a, b) => a.price - b.price);
    else if (sort === "Price: High → Low") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [brand, style, query, sort]);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)]">Shop</div>
        <h1 className="font-display text-6xl lg:text-8xl mt-2 leading-none">
          The Collection
        </h1>
        <p className="mt-4 text-muted-foreground max-w-xl">
          {products.length} pieces. Numbered, signed, printed on archival pigment.
        </p>

        {/* filter bar */}
        <div className="mt-12 glass-strong rounded-2xl p-4 lg:p-6 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Search className="size-4 text-muted-foreground shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by car, brand, model…"
              className="bg-transparent outline-none text-sm flex-1 placeholder:text-muted-foreground/60"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Select label="Brand" value={brand} options={brands} onChange={setBrand} />
            <Select label="Style" value={style} options={styles} onChange={setStyle} />
            <Select label="Sort" value={sort} options={[...sorts]} onChange={(v) => setSort(v as typeof sort)} />
          </div>
        </div>

        {/* grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {list.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group"
            >
              <Link to="/products/$slug" params={{ slug: p.slug }}>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-card shadow-card">
                  <img src={p.image} alt={p.title} className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.05]" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80" />
                  <button
                    onClick={(e) => { e.preventDefault(); wishlist.toggle(p.id); }}
                    className={`absolute top-4 right-4 size-10 grid place-items-center rounded-full glass-strong hover:bg-[var(--violet)] transition ${
                      wishlist.has(p.id) ? "text-[var(--violet-glow)]" : ""
                    }`}
                    aria-label="Wishlist"
                  >
                    <Heart className="size-4" fill={wishlist.has(p.id) ? "currentColor" : "none"} />
                  </button>
                  {p.limited && (
                    <div className="absolute top-4 left-4 text-[10px] tracking-[0.3em] uppercase px-2 py-1 bg-[var(--violet)]/90 rounded">
                      Limited
                    </div>
                  )}
                </div>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{p.brand}</div>
                    <div className="font-display text-2xl mt-0.5 leading-none truncate">{p.title}</div>
                  </div>
                  <div className="font-display text-xl shrink-0">{bdt(SIZES[0].price)}<span className="text-[10px] text-muted-foreground tracking-widest ml-1">+</span></div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {list.length === 0 && (
          <div className="mt-20 text-center text-muted-foreground">
            No matches. Try clearing filters.
          </div>
        )}
      </div>
    </div>
  );
}

function Select({
  label, value, options, onChange,
}: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <label className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-[var(--violet-glow)]/60 transition cursor-pointer text-sm">
      <span className="text-muted-foreground text-xs tracking-[0.2em] uppercase">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent outline-none cursor-pointer"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-[var(--charcoal)]">{o}</option>
        ))}
      </select>
    </label>
  );
}
