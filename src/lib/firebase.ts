import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAH9PjAc8magbupX59JKhD07qjL2SDDWAc",
  authDomain: "velocity-posters.firebaseapp.com",
  projectId: "velocity-posters",
  storageBucket: "velocity-posters.firebasestorage.app",
  messagingSenderId: "4460758717",
  appId: "1:4460758717:web:fee5eb10c5f8b7e68499d4",
  measurementId: "G-Z38MJ2J2QT",
};

let _app: FirebaseApp | null = null;
let _auth: Auth | null = null;
let _db: Firestore | null = null;

function ensure(): { app: FirebaseApp; auth: Auth; db: Firestore } {
  if (typeof window === "undefined") {
    throw new Error("Firebase is browser-only on this site.");
  }
  if (!_app) _app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  if (!_auth) _auth = getAuth(_app);
  if (!_db) _db = getFirestore(_app);
  return { app: _app, auth: _auth, db: _db };
}

export const getFirebase = ensure;
