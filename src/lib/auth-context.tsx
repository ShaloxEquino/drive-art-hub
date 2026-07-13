import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  signOut as fbSignOut,
  type User,
} from "firebase/auth";
import { doc, getDoc, onSnapshot, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { getFirebase } from "./firebase";
import { sendWelcomeEmail } from "./welcome-email.functions";

async function fireWelcomeEmail(uid: string, email: string | null, displayName: string | null) {
  if (!email) return;
  try {
    const { db } = getFirebase();
    await sendWelcomeEmail({ data: { toEmail: email, toName: displayName ?? undefined } });
    await updateDoc(doc(db, "users", uid), { welcomeEmailSent: true, welcomeEmailSentAt: serverTimestamp() });
  } catch (e) {
    console.warn("Welcome email failed (non-blocking):", e);
  }
}

type Profile = { uid: string; email: string | null; displayName: string | null; loyaltyPoints: number };

type AuthCtx = {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signInEmail: (email: string, password: string) => Promise<void>;
  signUpEmail: (email: string, password: string) => Promise<void>;
  signInGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const { auth } = getFirebase();
    // Complete any pending redirect sign-in (used as fallback when popups are blocked)
    getRedirectResult(auth).catch((e) => console.warn("Google redirect sign-in:", e?.code || e));
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      return;
    }
    const { db } = getFirebase();
    const ref = doc(db, "users", user.uid);
    // ensure profile exists
    getDoc(ref).then(async (snap) => {
      if (!snap.exists()) {
        await setDoc(ref, {
          email: user.email,
          displayName: user.displayName,
          loyaltyPoints: 50, // welcome bonus
          welcomeEmailSent: false,
          createdAt: serverTimestamp(),
        });
        // First-time account (email/password OR first Google sign-in) → send welcome once.
        fireWelcomeEmail(user.uid, user.email, user.displayName);
      } else if (snap.data()?.welcomeEmailSent !== true) {
        // Backfill for accounts created before this feature existed.
        fireWelcomeEmail(user.uid, user.email, user.displayName);
      }
    });
    const unsub = onSnapshot(ref, (snap) => {
      const d = snap.data();
      if (d) {
        setProfile({
          uid: user.uid,
          email: d.email ?? user.email,
          displayName: d.displayName ?? user.displayName,
          loyaltyPoints: typeof d.loyaltyPoints === "number" ? d.loyaltyPoints : 0,
        });
      }
    });
    return unsub;
  }, [user]);

  const value: AuthCtx = {
    user,
    profile,
    loading,
    async signInEmail(email, password) {
      const { auth } = getFirebase();
      await signInWithEmailAndPassword(auth, email, password);
    },
    async signUpEmail(email, password) {
      const { auth } = getFirebase();
      await createUserWithEmailAndPassword(auth, email, password);
    },
    async signInGoogle() {
      const { auth } = getFirebase();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      try {
        await signInWithPopup(auth, provider);
      } catch (e: unknown) {
        const code = (e as { code?: string })?.code || "";
        // In iframes (Lovable preview) popups are often blocked or closed by the parent.
        // Fall back to full-page redirect, which always works.
        if (
          code === "auth/popup-blocked" ||
          code === "auth/popup-closed-by-user" ||
          code === "auth/cancelled-popup-request" ||
          code === "auth/operation-not-supported-in-this-environment" ||
          code === "auth/internal-error"
        ) {
          await signInWithRedirect(auth, provider);
          return;
        }
        if (code === "auth/unauthorized-domain") {
          throw new Error(
            "This domain isn't authorized in Firebase. Add it under Firebase Console → Authentication → Settings → Authorized domains: " +
              window.location.hostname
          );
        }
        throw e;
      }
    },
    async signOut() {
      const { auth } = getFirebase();
      await fbSignOut(auth);
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used within AuthProvider");
  return v;
}
