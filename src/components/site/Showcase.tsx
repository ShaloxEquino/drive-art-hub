import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { bdt, SIZES } from "@/lib/currency";

export function Showcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  // Horizontal travel: ~ -70vw at end of section
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);

  return (
    <section id="collection" ref={sectionRef} className="relative h-[320vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12 w-full mb-10 flex items-end justify-between">
          <div>
            <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)]">
              The Collection
            </div>
            <h2 className="font-display text-6xl lg:text-8xl mt-2 leading-none">
              Hand-picked.<br />
              <span className="text-stroke">Horsepower as art.</span>
            </h2>
          </div>
          <div className="hidden md:block text-sm text-muted-foreground tracking-widest">
            01 / {products.length.toString().padStart(2, "0")}
          </div>
        </div>

        <motion.div style={{ x }} className="flex gap-8 pl-6 lg:pl-12 will-change-transform">
          {products.map((p, i) => (
            <Link
              key={p.id}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="group relative shrink-0 w-[78vw] sm:w-[58vw] md:w-[44vw] lg:w-[34vw] aspect-[16/10] rounded-2xl overflow-hidden glass shadow-card"
            >
              <img
                src={p.image}
                alt={p.title}
                className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                loading={i < 3 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 group-hover:ring-[var(--violet)]/40 transition" />
              <div className="absolute top-5 left-5 flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-white/70">
                <span className="size-1.5 rounded-full bg-[var(--violet-glow)] animate-pulse-glow" />
                {p.brand} · {p.era}
              </div>
              {p.limited && (
                <div className="absolute top-5 right-5 text-[10px] tracking-[0.3em] uppercase px-2 py-1 bg-[var(--violet)] text-white rounded">
                  Limited
                </div>
              )}
              <div className="absolute bottom-0 inset-x-0 p-7 flex items-end justify-between">
                <div>
                  <div className="font-display text-3xl lg:text-4xl leading-none">{p.title}</div>
                  <div className="text-xs text-muted-foreground mt-2 tracking-widest">{p.model}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">From</div>
                  <div className="font-display text-3xl">{bdt(SIZES[0].price)}</div>
                </div>
              </div>
            </Link>
          ))}
          <div className="shrink-0 w-[8vw]" />
        </motion.div>
      </div>
    </section>
  );
}
