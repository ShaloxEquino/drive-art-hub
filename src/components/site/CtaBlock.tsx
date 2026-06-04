import { Link } from "@tanstack/react-router";

export function CtaBlock() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 80% at 50% 50%, oklch(0.35 0.25 295 / 0.55), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 relative text-center">
        <h2 className="font-display text-[14vw] md:text-[10vw] leading-[0.85] tracking-tight">
          TURN HORSEPOWER<br />
          <span className="text-stroke">INTO WALL ART</span>
        </h2>
        <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
          Museum-grade pigment prints. Numbered, signed by the studio,
          shipped in custom protective sleeves.
        </p>
        <Link
          to="/shop"
          className="inline-flex mt-10 items-center gap-3 bg-[var(--violet)] hover:bg-[var(--violet-glow)] transition-colors text-white px-10 py-5 rounded-full text-sm tracking-[0.25em] uppercase"
        >
          Shop the Collection
        </Link>
      </div>
    </section>
  );
}
