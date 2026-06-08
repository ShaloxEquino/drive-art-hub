import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, ArrowLeft, Check } from "lucide-react";
import { getProduct, products } from "@/lib/products";
import { useWishlist } from "@/lib/store";
import { bdt, SIZES, type SizeId } from "@/lib/currency";
import { RatingForm } from "@/components/site/RatingForm";
import { useAuth } from "@/lib/auth-context";
import { doc, increment, updateDoc } from "firebase/firestore";
import { getFirebase } from "@/lib/firebase";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [] };
    const url = `https://drive-art-hub.lovable.app/products/${params.slug}`;
    return {
      meta: [
        { title: `${loaderData.title} — Velocity Posters` },
        { name: "description", content: loaderData.blurb },
        { property: "og:title", content: `${loaderData.title} — Velocity Posters` },
        { property: "og:description", content: loaderData.blurb },
        { property: "og:image", content: loaderData.image },
        { property: "og:url", content: url },
        { property: "og:type", content: "product" },
        { name: "twitter:image", content: loaderData.image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: loaderData.title,
            image: loaderData.image,
            description: loaderData.blurb,
            brand: { "@type": "Brand", name: loaderData.brand },
            offers: {
              "@type": "Offer",
              price: loaderData.price,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
              url,
            },
          }),
        },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center">
      <div className="text-center">
        <h1 className="font-display text-5xl">Poster not found</h1>
        <Link to="/shop" className="mt-6 inline-block text-[var(--violet-glow)]">← Back to shop</Link>
      </div>
    </div>
  ),
});

function FramedPoster({ imageUrl }: { imageUrl: string }) {
  const tex = useLoader(THREE.TextureLoader, imageUrl);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const grp = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    grp.current.rotation.y = Math.sin(t * 0.4) * 0.15;
    grp.current.rotation.x = Math.sin(t * 0.3) * 0.05;
  });

  // Aspect determined by texture
  const w = 2.2;
  const h = tex.image ? (tex.image.height / tex.image.width) * w : w * 1.4;

  return (
    <group ref={grp}>
      {/* outer frame */}
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[w + 0.18, h + 0.18, 0.08]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* mat */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[w + 0.06, h + 0.06, 0.01]} />
        <meshStandardMaterial color="#161616" />
      </mesh>
      {/* poster face */}
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={tex} roughness={0.55} metalness={0} />
      </mesh>
      {/* subtle glass sheen */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[w, h]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.06}
          roughness={0}
          transmission={0.9}
          thickness={0.05}
        />
      </mesh>
    </group>
  );
}

function ProductPage() {
  const p = Route.useLoaderData();
  const wishlist = useWishlist();
  const { user, profile } = useAuth();
  const [tab, setTab] = useState<"desc" | "specs" | "faq">("desc");
  const [sizeId, setSizeId] = useState<SizeId>("medium");
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const selectedSize = SIZES.find((s) => s.id === sizeId)!;
  const related = products.filter((x) => x.id !== p.id && x.brand === p.brand).slice(0, 4);
  const moreRelated = products.filter((x) => x.id !== p.id).slice(0, 4);
  const rel = related.length >= 3 ? related : moreRelated;

  async function addToCart() {
    setAdding(true);
    try {
      if (user) {
        // earn 10 points per ৳100 spent
        const points = Math.floor(selectedSize.price / 100) * 10;
        const { db } = getFirebase();
        await updateDoc(doc(db, "users", user.uid), { loyaltyPoints: increment(points) });
        // log order intent for later Excel sync
        await import("firebase/firestore").then(({ addDoc, collection, serverTimestamp }) =>
          addDoc(collection(db, "orders"), {
            userId: user.uid,
            userEmail: user.email,
            productId: p.id,
            productTitle: p.title,
            size: selectedSize.id,
            sizeLabel: selectedSize.label,
            price: selectedSize.price,
            currency: "BDT",
            pointsEarned: points,
            status: "cart",
            createdAt: serverTimestamp(),
          }),
        );
      }
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <Link to="/shop" className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition">
          <ArrowLeft className="size-3" /> Back to shop
        </Link>

        <div className="mt-8 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16">
          {/* 3D framed poster */}
          <div className="relative aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden glass-strong">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 40%, oklch(0.25 0.18 295 / 0.4), transparent 70%)",
              }}
            />
            <Canvas camera={{ position: [0, 0, 4], fov: 35 }} dpr={[1, 2]} shadows>
              <Suspense fallback={null}>
                <ambientLight intensity={0.6} />
                <spotLight position={[4, 5, 5]} intensity={45} angle={0.5} penumbra={1} color="#ffffff" />
                <spotLight position={[-4, -2, 3]} intensity={25} angle={0.6} penumbra={1} color="#B366FF" />
                <FramedPoster imageUrl={p.image} />
                <Environment preset="city" />
                <OrbitControls enableZoom enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={(2 * Math.PI) / 3} />
              </Suspense>
            </Canvas>
            <div className="absolute bottom-4 left-4 text-[10px] tracking-[0.3em] uppercase text-muted-foreground glass px-3 py-1.5 rounded-full">
              Drag to rotate · scroll to zoom
            </div>
          </div>

          {/* details */}
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)]">
                {p.brand} · {p.style}{p.limited ? " · Limited" : ""}
              </div>
              <h1 className="font-display text-6xl lg:text-7xl mt-3 leading-[0.9]">{p.title}</h1>
              <div className="mt-2 text-sm text-muted-foreground tracking-widest">{p.model}</div>
              <p className="mt-6 text-lg leading-relaxed text-foreground/85 max-w-lg">{p.blurb}</p>

              <div className="mt-8 flex items-end gap-6">
                <div className="font-display text-5xl">${p.price}</div>
                <div className="pb-2 text-xs text-muted-foreground tracking-widest">
                  Free worldwide shipping over $80
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button className="inline-flex items-center gap-3 bg-[var(--violet)] hover:bg-[var(--violet-glow)] transition text-white px-8 py-4 rounded-full text-sm tracking-[0.2em] uppercase">
                  <ShoppingBag className="size-4" /> Add to cart
                </button>
                <button className="inline-flex items-center gap-3 bg-foreground text-background hover:bg-[var(--violet-glow)] hover:text-white transition px-8 py-4 rounded-full text-sm tracking-[0.2em] uppercase">
                  Buy now
                </button>
                <button
                  onClick={() => wishlist.toggle(p.id)}
                  className={`size-12 grid place-items-center rounded-full border border-white/15 hover:border-[var(--violet-glow)] transition ${
                    wishlist.has(p.id) ? "text-[var(--violet-glow)] border-[var(--violet-glow)]" : ""
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className="size-4" fill={wishlist.has(p.id) ? "currentColor" : "none"} />
                </button>
              </div>

              {/* tabs */}
              <div className="mt-12 border-t border-white/5 pt-6">
                <div className="flex gap-6 text-xs tracking-[0.3em] uppercase">
                  {(["desc", "specs", "reviews", "faq"] as const).map((k) => (
                    <button
                      key={k}
                      onClick={() => setTab(k)}
                      className={`pb-3 border-b-2 transition ${
                        tab === k ? "border-[var(--violet-glow)] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {k === "desc" ? "Description" : k === "specs" ? "Specs" : k === "reviews" ? "Reviews" : "FAQ"}
                    </button>
                  ))}
                </div>
                <div className="mt-6 text-sm leading-relaxed text-foreground/80 min-h-[120px]">
                  {tab === "desc" && (
                    <p>
                      Printed on 250 gsm archival cotton paper with pigment inks rated to 200 years.
                      Each piece is hand-inspected, numbered, and shipped in a custom protective sleeve.
                      Available as a digital download after purchase.
                    </p>
                  )}
                  {tab === "specs" && (
                    <dl className="grid grid-cols-2 gap-y-3 gap-x-8">
                      {p.specs.map((s: { label: string; value: string }) => (
                        <div key={s.label} className="contents">
                          <dt className="text-muted-foreground tracking-widest text-xs uppercase">{s.label}</dt>
                          <dd>{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {tab === "reviews" && (
                    <div className="space-y-4">
                      <div className="glass rounded-xl p-4">
                        <div className="text-[var(--violet-glow)]">★★★★★</div>
                        <p className="mt-2">"Print quality is borderline absurd. Framed and mounted same week."</p>
                        <div className="text-xs text-muted-foreground mt-2">Marcus L. · verified buyer</div>
                      </div>
                      <div className="glass rounded-xl p-4">
                        <div className="text-[var(--violet-glow)]">★★★★★</div>
                        <p className="mt-2">"Cinematic in person. Photos don't do it justice."</p>
                        <div className="text-xs text-muted-foreground mt-2">Priya N.</div>
                      </div>
                    </div>
                  )}
                  {tab === "faq" && (
                    <ul className="space-y-3">
                      <li><strong>Shipping?</strong> Worldwide via DHL Express. 3–6 business days.</li>
                      <li><strong>Returns?</strong> 30 days, no questions, no fees.</li>
                      <li><strong>Frame?</strong> Sold unframed. Frame mockups shown for reference.</li>
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* related */}
        <div className="mt-32">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-4xl lg:text-5xl leading-none">You might also like</h2>
            <Link to="/shop" className="text-xs tracking-[0.3em] uppercase border-b border-white/30 pb-1 hover:border-[var(--violet-glow)] hover:text-[var(--violet-glow)] transition">
              View all
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rel.map((r) => (
              <Link key={r.id} to="/products/$slug" params={{ slug: r.slug }} className="group">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-card shadow-card">
                  <img src={r.image} alt={r.title} className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{r.brand}</div>
                    <div className="font-display text-xl mt-0.5 leading-none">{r.title}</div>
                  </div>
                  <div className="font-display text-lg">${r.price}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
