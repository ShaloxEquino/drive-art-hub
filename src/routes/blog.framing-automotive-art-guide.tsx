import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const URL = "https://drive-art-hub.lovable.app/blog/framing-automotive-art-guide";
const TITLE = "Framing Automotive Art: A Collector's Guide to Car Wall Art";
const DESC =
  "How to frame, mount, and display archival automotive posters. UV-protective glazing, museum mats, and hanging techniques used by serious car artwork collectors.";

export const Route = createFileRoute("/blog/framing-automotive-art-guide")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESC,
          url: URL,
          author: { "@type": "Organization", name: "Velocity Posters" },
          publisher: { "@type": "Organization", name: "Velocity Posters" },
          datePublished: "2026-06-07",
        }),
      },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <article className="pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)]">
          Field Notes · Vol. 02
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl lg:text-7xl mt-3 leading-[0.95]"
        >
          Framing Automotive Art
        </motion.h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          A collector's guide to mounting, glazing, and displaying museum-grade
          car wall art so it survives the next thirty years looking like the
          day you opened the tube.
        </p>

        <div className="prose prose-invert mt-12 max-w-none space-y-10 text-foreground/85 leading-relaxed">
          <section>
            <h2 className="font-display text-3xl mb-4">Why frames matter for archival prints</h2>
            <p>
              Every Velocity poster is printed on 270 gsm cotton-rag stock with
              twelve-channel pigment ink rated for a century of color stability.
              That longevity collapses the moment a print meets UV light, humid
              air, or acidic mat board. A well-built frame is not decoration —
              it is climate control for a piece of automotive art you intend to
              keep.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl mb-4">1. Choose UV-protective glazing</h2>
            <p>
              Standard picture glass blocks about 45 percent of UV. Museum-grade
              acrylic — Tru Vue Optium or equivalent — blocks 99 percent and
              cuts reflection to under 1.5 percent. For a 24 × 36 poster you
              will pay more for the glazing than for the frame; this is the
              single highest-impact upgrade and the one we recommend without
              hesitation.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl mb-4">2. Use a true acid-free mat</h2>
            <p>
              A mat is not just a visual border — it lifts the print away from
              the glazing so condensation can't transfer ink. Specify 8-ply
              cotton rag, buffered, acid- and lignin-free. Bevel the window at
              45 degrees and leave a 4-to-6 inch reveal on a 24 × 36 piece for
              the cinematic gallery look.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl mb-4">3. Mount with hinges, never adhesive</h2>
            <p>
              Permanent mounting destroys collector value. Use Japanese tissue
              T-hinges along the top edge with wheat-starch paste, so the print
              hangs freely behind the mat. This is the same technique used by
              the V&A and the Petersen — reversible, archival, invisible from
              the front.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl mb-4">4. Pick the frame profile</h2>
            <p>
              Cinematic and editorial pieces (911, M5, R8) sit best in a thin
              black aluminum profile, 8 to 12 mm face. Brutalist and JDM work
              (M4, R34) holds its own in a deeper raw-walnut or smoked oak
              shadow box. Off-road and rally posters (Sterrato, 22B) take a
              warmer brass or oxidized brown profile. The rule: let the car
              choose the metal.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl mb-4">5. Hang it like a curator</h2>
            <p>
              Center the print at 57 inches from the floor — the international
              gallery standard. Use two D-rings and braided wire, never a
              sawtooth. Keep the piece out of direct sun and at least one meter
              from radiators, fireplaces, and exterior walls that get cold in
              winter. A single warm 2700K spot at a 30-degree angle is all the
              lighting a good print needs.
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl mb-4">Quick-reference checklist</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Museum-grade UV-protective acrylic (Tru Vue Optium or equivalent)</li>
              <li>8-ply cotton rag mat, buffered, acid- and lignin-free</li>
              <li>Japanese tissue T-hinges with wheat-starch paste</li>
              <li>Aluminum, walnut, or brass profile chosen to match the car</li>
              <li>Centerline at 57 inches, two D-rings, braided wire</li>
              <li>Warm 2700K spot, no direct sun, stable humidity</li>
            </ul>
          </section>
        </div>

        <div className="mt-16 border-t border-white/10 pt-10">
          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 rounded-full text-sm tracking-[0.2em] uppercase font-medium hover:bg-[var(--violet-glow)] transition-colors"
          >
            Browse the collection
            <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
          </Link>
        </div>
      </div>
    </article>
  );
}
