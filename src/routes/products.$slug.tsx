import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, ArrowLeft, Check, Download } from "lucide-react";
import { getProduct, products } from "@/lib/products";
import { useWishlist } from "@/lib/store";
import { bdt, SIZES, type SizeId } from "@/lib/currency";
import { RatingForm } from "@/components/site/RatingForm";
import { useAuth } from "@/lib/auth-context";
import { doc, increment, updateDoc } from "firebase/firestore";
import { getFirebase } from "@/lib/firebase";
import { useServerFn } from "@tanstack/react-start";
import { syncOrderToExcel } from "@/lib/excel-sync.functions";
import { sendOrderConfirmation } from "@/lib/email.functions";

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

function FramedPoster({
  imageUrl,
  orientation,
  framed,
}: {
  imageUrl: string;
  orientation: "portrait" | "landscape";
  framed: boolean;
}) {
  const tex = useLoader(THREE.TextureLoader, imageUrl);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  const grp = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    grp.current.rotation.y = Math.sin(t * 0.4) * 0.15;
    grp.current.rotation.x = Math.sin(t * 0.3) * 0.05;
  });

  // Frame aspect determined by chosen size.
  const portraitAspect = 12 / 18; // small/medium
  const landscapeAspect = 36 / 24; // large
  const isPortrait = orientation === "portrait";
  const h = isPortrait ? 2.6 : 1.6;
  const w = isPortrait ? h * portraitAspect : h * landscapeAspect;
  const frameThickness = framed ? 0.18 : 0.04;
  const matInset = framed ? 0.06 : 0.02;

  // Object-fit: cover — keep the image's natural aspect, crop what overflows.
  // Use the texture's own image dimensions when available; fall back to 1:1.
  const img = tex.image as { width?: number; height?: number } | undefined;
  const imgAspect = img?.width && img?.height ? img.width / img.height : 1;
  const frameAspect = w / h;
  if (imgAspect > frameAspect) {
    // image wider than frame → crop sides
    const r = frameAspect / imgAspect;
    tex.repeat.set(r, 1);
    tex.offset.set((1 - r) / 2, 0);
  } else {
    // image taller than frame → crop top/bottom
    const r = imgAspect / frameAspect;
    tex.repeat.set(1, r);
    tex.offset.set(0, (1 - r) / 2);
  }
  tex.needsUpdate = true;

  return (
    <group ref={grp}>
      {/* outer frame */}
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[w + frameThickness, h + frameThickness, 0.08]} />
        <meshStandardMaterial color={framed ? "#0a0a0a" : "#1a1a1a"} metalness={framed ? 0.9 : 0.3} roughness={framed ? 0.25 : 0.6} />
      </mesh>
      {/* mat */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[w + matInset, h + matInset, 0.01]} />
        <meshStandardMaterial color="#161616" />
      </mesh>
      {/* poster face */}
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={tex} roughness={0.55} metalness={0} />
      </mesh>
      {framed && (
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
      )}
    </group>
  );
}

function ProductPage() {
  const p = Route.useLoaderData();
  const wishlist = useWishlist();
  const { user, profile } = useAuth();
  const [tab, setTab] = useState<"desc" | "specs" | "faq">("desc");
  const [sizeId, setSizeId] = useState<SizeId>("medium");
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const selectedSize = SIZES.find((s) => s.id === sizeId)!;
  const related = products.filter((x) => x.id !== p.id && x.brand === p.brand).slice(0, 4);
  const moreRelated = products.filter((x) => x.id !== p.id).slice(0, 4);
  const rel = related.length >= 3 ? related : moreRelated;

  const syncOrder = useServerFn(syncOrderToExcel);
  const sendEmail = useServerFn(sendOrderConfirmation);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);

  const TAX_RATE = 0.05;
  const fmtBdt = (n: number) => `${Math.round(n).toLocaleString("en-IN")} BDT`;

  function downloadInvoice(orderId: string, snapshot: { qty: number; sizeId: SizeId }) {
    const size = SIZES.find((s) => s.id === snapshot.sizeId)!;
    const date = new Date().toLocaleString("en-GB", { timeZone: "Asia/Dhaka" });
    const unit = size.price;
    const subtotal = unit * snapshot.qty;
    const tax = subtotal * TAX_RATE;
    const shipping = subtotal >= 3000 ? 0 : 0;
    const total = subtotal + tax + shipping;
    const points = Math.floor(subtotal / 100) * 10;
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Invoice ${orderId}</title>
<style>body{font-family:Arial;background:#fff;color:#111;padding:32px}.w{max-width:680px;margin:0 auto;border:1px solid #eee;border-radius:12px;overflow:hidden}.h{background:#0f0f12;color:#fff;padding:24px 28px;letter-spacing:.3em}.m{padding:20px 28px;border-bottom:1px solid #eee;font-size:13px}.r{display:flex;justify-content:space-between;padding:4px 0}table{width:100%;border-collapse:collapse}th,td{padding:14px 28px;border-bottom:1px solid #eee;font-size:14px;text-align:left;vertical-align:top}th{background:#fafafa;text-transform:uppercase;letter-spacing:.15em;font-size:11px}.tt{padding:8px 28px 18px;background:#fafafa}.tt .r{padding:6px 0}.g{font-weight:700;font-size:17px;border-top:1px solid #e5e5e5;margin-top:8px;padding-top:12px}.f{padding:18px 28px;font-size:12px;color:#666;text-align:center}.tag{display:inline-block;background:#f3f3f3;padding:2px 8px;border-radius:999px;font-size:11px;text-transform:uppercase;letter-spacing:.12em}</style></head><body><div class="w"><div class="h">VELOCITY · INVOICE</div><div class="m"><div class="r"><span>Order #</span><strong>${orderId}</strong></div><div class="r"><span>Date</span><span>${date}</span></div><div class="r"><span>Customer</span><span>${user?.email ?? "Guest"}</span></div></div><table><thead><tr><th>Item</th><th>Size</th><th style="text-align:center">Qty</th><th style="text-align:right">Unit</th><th style="text-align:right">Amount</th></tr></thead><tbody><tr><td><strong>${p.title}</strong><div style="margin-top:6px"><span class="tag">${size.orientation}</span></div></td><td>${size.label}</td><td style="text-align:center">${snapshot.qty}</td><td style="text-align:right">${fmtBdt(unit)}</td><td style="text-align:right">${fmtBdt(subtotal)}</td></tr></tbody></table><div class="tt"><div class="r"><span>Subtotal</span><span>${fmtBdt(subtotal)}</span></div><div class="r"><span>VAT (${Math.round(TAX_RATE * 100)}%)</span><span>${fmtBdt(tax)}</span></div><div class="r"><span>Shipping</span><span>${subtotal >= 3000 ? "Free" : fmtBdt(0)}</span></div><div class="r g"><span>Total (BDT)</span><span>${fmtBdt(total)}</span></div><div class="r" style="color:#5b2bd9;margin-top:6px"><span>Loyalty earned</span><span>+${points} pts</span></div></div><div class="f">Thank you — Designed &amp; Crafted in Bangladesh<br/>business.abdulhyetamim@gmail.com · +880 1814-080377</div></div></body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `velocity-invoice-${orderId}.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function addToCart() {
    setAdding(true);
    try {
      const unit = selectedSize.price;
      const subtotal = unit * qty;
      const points = Math.floor(subtotal / 100) * 10;
      let orderId = `local-${Date.now()}`;
      if (user) {
        const { db } = getFirebase();
        await updateDoc(doc(db, "users", user.uid), { loyaltyPoints: increment(points) });
        const { addDoc, collection, serverTimestamp } = await import("firebase/firestore");
        const docRef = await addDoc(collection(db, "orders"), {
          userId: user.uid,
          userEmail: user.email,
          productId: p.id,
          productTitle: p.title,
          size: selectedSize.id,
          sizeLabel: selectedSize.label,
          orientation: selectedSize.orientation,
          quantity: qty,
          unitPrice: unit,
          price: subtotal,
          currency: "BDT",
          pointsEarned: points,
          status: "cart",
          createdAt: serverTimestamp(),
        });
        orderId = docRef.id;
      }
      syncOrder({
        data: {
          orderId,
          userEmail: user?.email ?? "guest@velocity",
          productId: p.id,
          productTitle: p.title,
          size: `${selectedSize.id} x${qty}`,
          price: subtotal,
          pointsEarned: points,
        },
      }).catch((e) => console.warn("Excel sync failed:", e));
      if (user?.email) {
        sendEmail({
          data: {
            orderId,
            toEmail: user.email,
            toName: user.displayName ?? undefined,
            productTitle: p.title,
            productImage: p.image,
            size: selectedSize.label,
            orientation: selectedSize.orientation,
            quantity: qty,
            unitPrice: unit,
            price: subtotal,
            taxRate: TAX_RATE,
            pointsEarned: points,
          },
        }).catch((e) => console.warn("Email send failed:", e));
      }
      setLastOrderId(orderId);
      // auto-download invoice immediately on successful add
      downloadInvoice(orderId, { qty, sizeId });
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
                <FramedPoster key={selectedSize.id} imageUrl={p.image} orientation={selectedSize.orientation} framed={selectedSize.framed} />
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

              {/* size selector */}
              <div className="mt-8">
                <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">Choose your size</div>
                <div className="grid grid-cols-3 gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSizeId(s.id)}
                      className={`text-left rounded-xl border p-3 transition ${
                        sizeId === s.id
                          ? "border-[var(--violet-glow)] bg-[var(--violet)]/10"
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                        {s.orientation}{s.framed ? " · Framed" : " · Unframed"}
                      </div>
                      <div className="font-display text-base mt-1 leading-tight">{s.label}</div>
                      <div className="mt-1 text-sm">{bdt(s.price)}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Quantity</div>
                <div className="inline-flex items-center rounded-full border border-white/10 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-4 py-2 hover:bg-white/5 transition text-lg"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <div className="w-10 text-center font-display">{qty}</div>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    className="px-4 py-2 hover:bg-white/5 transition text-lg"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mt-6 flex items-end gap-6">
                <div className="font-display text-5xl">{bdt(selectedSize.price * qty)}</div>
                <div className="pb-2 text-xs text-muted-foreground tracking-widest">
                  Incl. 5% VAT · Free shipping over 3,000 BDT · Earn {Math.floor((selectedSize.price * qty) / 100) * 10} pts
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={addToCart}
                  disabled={adding}
                  className="inline-flex items-center gap-3 bg-[var(--violet)] hover:bg-[var(--violet-glow)] disabled:opacity-60 transition text-white px-8 py-4 rounded-full text-sm tracking-[0.2em] uppercase"
                >
                  {added ? <><Check className="size-4" /> Added</> : <><ShoppingBag className="size-4" /> Add to cart</>}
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
              {lastOrderId && (
                <button
                  onClick={() => downloadInvoice(lastOrderId, { qty, sizeId })}
                  className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-[var(--violet-glow)] hover:underline"
                >
                  <Download className="size-3" /> Download invoice · #{lastOrderId.slice(-6)}
                </button>
              )}
              {user && profile && (
                <div className="mt-3 text-xs text-muted-foreground tracking-widest">
                  Your loyalty balance: <span className="text-[var(--violet-glow)]">{profile.loyaltyPoints} pts</span>
                </div>
              )}

              {/* tabs */}
              <div className="mt-12 border-t border-white/5 pt-6">
                <div className="flex gap-6 text-xs tracking-[0.3em] uppercase">
                  {(["desc", "specs", "faq"] as const).map((k) => (
                    <button
                      key={k}
                      onClick={() => setTab(k)}
                      className={`pb-3 border-b-2 transition ${
                        tab === k ? "border-[var(--violet-glow)] text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {k === "desc" ? "Description" : k === "specs" ? "Specs" : "FAQ"}
                    </button>
                  ))}
                </div>
                <div className="mt-6 text-sm leading-relaxed text-foreground/80 min-h-[120px]">
                  {tab === "desc" && (
                    <p>
                      Printed on 250 gsm archival cotton paper with pigment inks rated to 200 years.
                      Each piece is hand-inspected, numbered, and shipped in a custom protective sleeve.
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
                  {tab === "faq" && (
                    <ul className="space-y-3">
                      <li><strong>Shipping?</strong> Within Bangladesh 1–3 days. International 5–10 days.</li>
                      <li><strong>Returns?</strong> 30 days, no questions, no fees.</li>
                      <li><strong>Frame?</strong> Medium size ships framed. Small and Large are unframed.</li>
                    </ul>
                  )}
                </div>
              </div>

              {/* honest ratings */}
              <div className="mt-10">
                <RatingForm productId={p.id} productTitle={p.title} />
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
                  <div className="font-display text-lg">{bdt(SIZES[0].price)}<span className="text-[10px] text-muted-foreground tracking-widest ml-0.5">+</span></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
