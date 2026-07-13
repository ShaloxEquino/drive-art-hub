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
import { doc, getDoc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";
import { getFirebase } from "./firebase";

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
    getDoc(ref).then((snap) => {
      if (!snap.exists()) {
        setDoc(ref, {
          email: user.email,
          displayName: user.displayName,
          loyaltyPoints: 50, // welcome bonus
          createdAt: serverTimestamp(),
        });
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
      await signInWithPopup(auth, new GoogleAuthProvider());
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
