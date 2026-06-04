const quotes = [
  { q: "These aren't posters. They're framed obsession.", a: "Marcus L.", t: "GT3 owner, Stuttgart" },
  { q: "The R34 print stops everyone who walks into my garage.", a: "Hiro K.", t: "Tokyo" },
  { q: "Print quality is borderline absurd. I bought four.", a: "Sara V.", t: "Amsterdam" },
  { q: "It's the closest thing to owning the car itself.", a: "Daniel R.", t: "Los Angeles" },
  { q: "Shipped to Oslo in three days. Framed and on the wall.", a: "Erik H.", t: "Norway" },
  { q: "Cinematic in person. Photos don't do them justice.", a: "Priya N.", t: "London" },
];

export function Testimonials() {
  const loop = [...quotes, ...quotes];
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 mb-12">
        <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)]">
          From the garage
        </div>
        <h2 className="font-display text-5xl lg:text-7xl mt-2 leading-none">
          Owners speak.
        </h2>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[var(--ink)] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[var(--ink)] to-transparent pointer-events-none" />
        <div className="flex gap-6 animate-marquee w-max">
          {loop.map((q, i) => (
            <figure
              key={i}
              className="w-[420px] shrink-0 glass-strong rounded-2xl p-8"
            >
              <blockquote className="text-xl leading-snug">"{q.q}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="size-10 rounded-full bg-gradient-to-br from-[var(--violet)] to-[var(--violet-glow)]" />
                <div>
                  <div className="text-sm">{q.a}</div>
                  <div className="text-xs text-muted-foreground tracking-widest">{q.t}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
