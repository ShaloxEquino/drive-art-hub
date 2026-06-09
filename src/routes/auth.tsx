import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — Velocity Posters" },
      { name: "description", content: "Sign in or create your Velocity Posters account to earn loyalty points." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { user, signInEmail, signUpEmail, signInGoogle } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) navigate({ to: "/", replace: true });
  }, [user, navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    try {
      if (mode === "signin") await signInEmail(email, password);
      else await signUpEmail(email, password);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Authentication failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="mx-auto max-w-md">
        <div className="text-xs tracking-[0.4em] uppercase text-[var(--violet-glow)]">
          {mode === "signin" ? "Welcome back" : "Join Velocity"}
        </div>
        <h1 className="font-display text-5xl mt-2 leading-none">
          {mode === "signin" ? "Sign in" : "Create account"}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {mode === "signup"
            ? "Get 50 loyalty points as a welcome bonus, then earn 10 points per 100 BDT spent."
            : "Pick up where you left off and check your loyalty balance."}
        </p>

        <button
          type="button"
          onClick={() => signInGoogle().catch((e) => setErr(e.message))}
          className="mt-8 w-full px-6 py-3 rounded-full border border-white/15 hover:border-[var(--violet-glow)] hover:text-[var(--violet-glow)] transition text-sm tracking-[0.2em] uppercase"
        >
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-muted-foreground">
          <div className="flex-1 h-px bg-white/10" /> or <div className="flex-1 h-px bg-white/10" />
        </div>

        <form onSubmit={submit} className="space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full glass-strong rounded-full px-5 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--violet-glow)]"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6 chars)"
            className="w-full glass-strong rounded-full px-5 py-3 text-sm outline-none focus:ring-1 focus:ring-[var(--violet-glow)]"
          />
          {err && <p className="text-xs text-red-400">{err}</p>}
          <button
            type="submit"
            disabled={busy}
            className="w-full bg-[var(--violet)] hover:bg-[var(--violet-glow)] disabled:opacity-60 transition text-white px-6 py-3 rounded-full text-sm tracking-[0.2em] uppercase"
          >
            {busy ? "…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        <button
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-6 text-xs tracking-[0.3em] uppercase text-muted-foreground hover:text-[var(--violet-glow)] transition"
        >
          {mode === "signin" ? "No account? Create one →" : "Already have an account? Sign in →"}
        </button>

        <div className="mt-10 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">← Back home</Link>
        </div>
      </div>
    </div>
  );
}
