export function Footer() {
  return (
    <footer className="border-t border-white/5 mt-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 py-16 grid md:grid-cols-4 gap-12">
        <div>
          <div className="font-display tracking-[0.18em] text-2xl">VELOCITY</div>
          <p className="text-sm text-muted-foreground mt-3 max-w-xs">
            Cinematic automotive posters. Printed in archival pigment. Shipped worldwide.
          </p>
        </div>
        {[
          { h: "Shop", l: ["All Posters", "Limited Editions", "New Drops", "Bestsellers"] },
          { h: "Studio", l: ["Story", "Press", "Stockists", "Affiliate"] },
          { h: "Support", l: ["Shipping", "Returns", "Care", "Contact"] },
        ].map((c) => (
          <div key={c.h}>
            <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{c.h}</div>
            <ul className="mt-4 space-y-2 text-sm">
              {c.l.map((x) => (
                <li key={x}><a href="#" className="hover:text-[var(--violet-glow)] transition">{x}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12 py-6 flex items-center justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Velocity Posters. All rights reserved.</span>
          <span className="tracking-[0.3em] uppercase">Drive Art · Own Speed</span>
        </div>
      </div>
    </footer>
  );
}
