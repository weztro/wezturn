"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updatePassword,
  type User,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase/config";
import { logAdminActivity } from "@/lib/firestore/cmsService";

interface AdminAuthContextValue {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  authError: string | null;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  changeAdminPassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

async function checkIsAuthorizedAdmin(
  user: User
): Promise<{ authorized: boolean; reason?: string }> {
  try {
    const tokenResult = await user.getIdTokenResult();
    if (
      tokenResult.claims.admin === true ||
      tokenResult.claims.role === "admin"
    ) {
      return { authorized: true };
    }

    const adminDoc = await getDoc(doc(db, "adminUsers", user.uid));
    if (!adminDoc.exists()) {
      return {
        authorized: false,
        reason: `No Firestore document found at adminUsers/${user.uid}. Create this document with role: "admin".`,
      };
    }

    const role = adminDoc.data()?.role;
    if (role === "admin") {
      return { authorized: true };
    }

    return {
      authorized: false,
      reason: `Document adminUsers/${user.uid} exists, but field "role" is "${String(role)}" instead of "admin".`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown Firestore error";
    return {
      authorized: false,
      reason: `Could not verify adminUsers/${user.uid}: ${msg}`,
    };
  }
}

export function AdminAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      const { authorized, reason } = await checkIsAuthorizedAdmin(fbUser);
      if (!authorized) {
        setUser(fbUser);
        setIsAdmin(false);
        setAuthError(
          reason ||
            "This account is not authorized as a WEZTURN administrator."
        );
      } else {
        setUser(fbUser);
        setIsAdmin(true);
        setAuthError(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setAuthError(null);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const { authorized, reason } = await checkIsAuthorizedAdmin(cred.user);
      if (!authorized) {
        await firebaseSignOut(auth);
        setAuthError(
          reason ||
            "Access denied: your account does not have administrator privileges."
        );
        return false;
      }
      setUser(cred.user);
      setIsAdmin(true);
      await logAdminActivity(
        "Admin signed in",
        "Auth",
        `Signed in as ${cred.user.email}`,
        cred.user.email || "admin"
      );
      return true;
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Invalid email or password";
      setAuthError(msg);
      return false;
    }
  }, []);

  const signOut = useCallback(async () => {
    if (user?.email) {
      await logAdminActivity("Admin signed out", "Auth", "Session ended", user.email);
    }
    await firebaseSignOut(auth);
    setUser(null);
    setIsAdmin(false);
  }, [user]);

  const changeAdminPassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      if (!user || !user.email) {
        throw new Error("No authenticated admin user.");
      }
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      await logAdminActivity(
        "Password changed",
        "Security",
        "Admin account password updated.",
        user.email
      );
    },
    [user]
  );

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        authError,
        signIn,
        signOut,
        changeAdminPassword,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  }
  return ctx;
}
