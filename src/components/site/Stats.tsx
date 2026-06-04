import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

const stats = [
  { v: 48230, s: "+", label: "Posters Shipped" },
  { v: 27, s: "", label: "Studio Artists" },
  { v: 192000, s: "+", label: "Digital Downloads" },
  { v: 64, s: "", label: "Countries" },
];

export function Stats() {
  return (
    <section id="story" className="relative py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)]">
          Why Velocity
        </div>
        <h2 className="font-display text-5xl lg:text-7xl mt-2 leading-[0.95] max-w-4xl">
          We treat horsepower like
          <span className="text-stroke"> a sculpture.</span>
        </h2>

        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
          {stats.map((s) => (
            <div key={s.label} className="bg-[var(--charcoal)] p-8 lg:p-12">
              <div className="font-display text-5xl lg:text-7xl tabular-nums">
                <Counter to={s.v} suffix={s.s} />
              </div>
              <div className="mt-3 text-xs tracking-[0.3em] uppercase text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
