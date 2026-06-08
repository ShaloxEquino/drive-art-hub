import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Heart, Eye } from "lucide-react";
import { featured } from "@/lib/products";
import { useWishlist } from "@/lib/store";
import { bdt, SIZES } from "@/lib/currency";

export function Featured() {
  const items = featured().slice(0, 6);
  const wishlist = useWishlist();

  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="flex items-end justify-between mb-14">
          <div>
            <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)]">
              Featured Drops
            </div>
            <h2 className="font-display text-5xl lg:text-7xl mt-2 leading-none">
              The current lineup.
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden md:inline-flex text-sm tracking-[0.3em] uppercase border-b border-white/30 pb-1 hover:border-[var(--violet-glow)] hover:text-[var(--violet-glow)] transition"
          >
            View all →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {items.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <Link to="/products/$slug" params={{ slug: p.slug }} className="block">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-charcoal shadow-card">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[var(--violet)]/10 transition" />

                  {/* hover actions */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition duration-500">
                    <button
                      onClick={(e) => { e.preventDefault(); wishlist.toggle(p.id); }}
                      className={`size-10 grid place-items-center rounded-full glass-strong hover:bg-[var(--violet)] transition ${
                        wishlist.has(p.id) ? "text-[var(--violet-glow)]" : ""
                      }`}
                      aria-label="Wishlist"
                    >
                      <Heart className="size-4" fill={wishlist.has(p.id) ? "currentColor" : "none"} />
                    </button>
                    <button className="size-10 grid place-items-center rounded-full glass-strong hover:bg-[var(--violet)] transition" aria-label="Quick view">
                      <Eye className="size-4" />
                    </button>
                  </div>

                  {p.limited && (
                    <div className="absolute top-4 left-4 text-[10px] tracking-[0.3em] uppercase px-2 py-1 bg-[var(--violet)]/90 rounded">
                      Limited
                    </div>
                  )}
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                      {p.brand} · {p.style}
                    </div>
                    <div className="font-display text-2xl mt-1 leading-none">{p.title}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">From</div>
                    <div className="font-display text-2xl">{bdt(SIZES[0].price)}</div>
                    <button className="mt-1 text-[10px] tracking-[0.3em] uppercase text-[var(--violet-glow)] hover:underline">
                      Add to cart
                    </button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
