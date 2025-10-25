// src/store/auth.tsx
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

type UserProfile = {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  goal?: 'loss' | 'gain' | 'balance' | 'vegan';
  targets?: { calories: number; carbsG: number; proteinG: number; fatG: number };
  createdAt?: FirebaseFirestoreTypes.FieldValue | FirebaseFirestoreTypes.Timestamp;
  updatedAt?: FirebaseFirestoreTypes.FieldValue | FirebaseFirestoreTypes.Timestamp;
};

type AuthCtx = {
  user: FirebaseAuthTypes.User | null;
  loading: boolean;
  signIn: (email: string, pass: string) => Promise<void>;
  signUp: (email: string, pass: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  upsertUserProfile: (extra?: Partial<UserProfile>) => Promise<void>;
  requireVerified: () => Promise<boolean>;
  resendVerification: () => Promise<void>;
};

const Ctx = createContext<AuthCtx>(null as unknown as AuthCtx);
export const useAuth = () => useContext(Ctx);

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = auth().onAuthStateChanged(u => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  const signIn = async (email: string, pass: string) => {
    await auth().signInWithEmailAndPassword(email, pass);
  };

  const signUp = async (email: string, pass: string) => {
    const res = await auth().createUserWithEmailAndPassword(email, pass);
    try {
      await res.user.sendEmailVerification();
    } catch {}
    await firestore().collection('users').doc(res.user.uid).set({
      uid: res.user.uid,
      displayName: res.user.displayName ?? '',
      email: res.user.email ?? email,
      photoURL: res.user.photoURL ?? '',
      createdAt: firestore.FieldValue.serverTimestamp(),
      updatedAt: firestore.FieldValue.serverTimestamp(),
    } as UserProfile);
  };

  const signOut = () => auth().signOut();

  const resetPassword = (email: string) => auth().sendPasswordResetEmail(email);

  const upsertUserProfile = async (extra?: Partial<UserProfile>) => {
    const u = auth().currentUser;
    if (!u) return;

    const ref = firestore().collection('users').doc(u.uid);
    const base: Partial<UserProfile> = {
      uid: u.uid,
      displayName: u.displayName ?? '',
      email: u.email ?? '',
      photoURL: u.photoURL ?? '',
      updatedAt: firestore.FieldValue.serverTimestamp(),
      ...extra,
    };

    const snap = await ref.get();
    if (typeof snap.exists === 'function' ? snap.exists() : snap.exists) {
      await ref.update(base);
    } else {
      await ref.set({
        ...base,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });
    }
  };

  const requireVerified = async (): Promise<boolean> => {
    const u = auth().currentUser;
    if (!u) return false;
    await u.reload();
    const providers = (u.providerData || []).map(p => p?.providerId);
    if (providers.includes('google.com') || providers.includes('apple.com')) return true;
    return !!u.emailVerified;
  };

  const resendVerification = async () => {
    const u = auth().currentUser;
    if (!u) throw new Error('Chưa đăng nhập');
    await u.sendEmailVerification();
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      signIn,
      signUp,
      signOut,
      resetPassword,
      upsertUserProfile,
      requireVerified,
      resendVerification,
    }),
    [user, loading]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export default AuthProvider;
