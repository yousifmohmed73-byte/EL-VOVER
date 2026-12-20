import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, OWNER_UID } from "../config/firebase";
import type { AppUser } from "../types";

interface AuthValue {
  firebaseUser: User | null;
  profile: AppUser | null;
  loading: boolean;
  isOwner: boolean;
  refreshProfile: () => Promise<void>;
}
const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async (user: User) => {
    const ref = doc(db, "users", user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data() as AppUser;
      setProfile({ ...data, uid: user.uid, role: user.uid === OWNER_UID ? "owner" : "student" });
    } else {
      const base: AppUser = {
        uid: user.uid,
        name: user.displayName || user.email?.split("@")[0] || "طالب",
        email: user.email || "",
        role: user.uid === OWNER_UID ? "owner" : "student",
        createdAt: new Date().toISOString()
      };
      await setDoc(ref, { ...base, createdAt: serverTimestamp() }, { merge: true });
      setProfile(base);
    }
  };

  useEffect(() => onAuthStateChanged(auth, async (user) => {
    setFirebaseUser(user);
    if (user) {
      try { await loadProfile(user); } catch (error) { console.error(error); setProfile(null); }
    } else setProfile(null);
    setLoading(false);
  }), []);

  const value = useMemo(() => ({
    firebaseUser, profile, loading,
    isOwner: firebaseUser?.uid === OWNER_UID,
    refreshProfile: async () => { if (firebaseUser) await loadProfile(firebaseUser); }
  }), [firebaseUser, profile, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}
