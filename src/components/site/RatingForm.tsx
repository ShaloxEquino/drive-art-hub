import { useState } from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getFirebase } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";

function Stars({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{label}</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            key={n}
            onClick={() => onChange(n === value ? 0 : n)}
            aria-label={`${label} ${n} stars`}
            className="p-0.5 hover:scale-110 transition"
          >
            <Star
              className={`size-4 ${
                n <= value ? "fill-[var(--violet-glow)] text-[var(--violet-glow)]" : "text-muted-foreground"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function RatingForm({ productId, productTitle }: { productId?: string; productTitle?: string }) {
  const { user } = useAuth();
  const [website, setWebsite] = useState(0);
  const [service, setService] = useState(0);
  const [product, setProduct] = useState(0);
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!website && !service && !product) {
      setErr("Rate at least one category.");
      return;
    }
    setBusy(true);
    setErr(null);
    try {
      const { db } = getFirebase();
      await addDoc(collection(db, "ratings"), {
        website: website || null,
        service: service || null,
        product: product || null,
        comment: comment.trim() || null,
        productId: productId ?? null,
        productTitle: productTitle ?? null,
        userId: user?.uid ?? null,
        userEmail: user?.email ?? null,
        createdAt: serverTimestamp(),
      });
      setDone(true);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not submit");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="glass-strong rounded-2xl p-6 text-center">
        <div className="text-[var(--violet-glow)] text-2xl">★</div>
        <div className="mt-2 font-display text-xl">Thank you</div>
        <div className="text-xs text-muted-foreground mt-1">Your feedback was recorded.</div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="glass-strong rounded-2xl p-6 space-y-4">
      <div>
        <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)]">Rate us</div>
        <div className="font-display text-2xl mt-1 leading-none">All ratings optional</div>
      </div>
      <div className="space-y-2.5">
        <Stars label="Website" value={website} onChange={setWebsite} />
        <Stars label="Service" value={service} onChange={setService} />
        <Stars label={productTitle ? "This product" : "Product"} value={product} onChange={setProduct} />
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value.slice(0, 500))}
        rows={2}
        placeholder="Optional comment…"
        className="w-full bg-black/30 rounded-xl px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-[var(--violet-glow)] resize-none"
      />
      {err && <p className="text-xs text-red-400">{err}</p>}
      <button
        type="submit"
        disabled={busy}
        className="w-full bg-[var(--violet)] hover:bg-[var(--violet-glow)] disabled:opacity-60 transition text-white px-6 py-2.5 rounded-full text-xs tracking-[0.3em] uppercase"
      >
        {busy ? "…" : "Submit rating"}
      </button>
    </form>
  );
}
