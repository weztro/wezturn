import { createRemoteJWKSet, jwtVerify } from "jose";

const FIREBASE_JWKS = createRemoteJWKSet(
  new URL(
    "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"
  )
);

export interface VerifiedFirebaseUser {
  uid: string;
  email?: string;
  isAdminClaim: boolean;
}

/**
 * Verifies a Firebase ID token sent in the Authorization: Bearer <token> header
 * using Google's public JWKS without requiring a private service account key.
 */
export async function verifyFirebaseIdToken(
  authHeader: string | null
): Promise<VerifiedFirebaseUser | null> {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.slice(7).trim();
  const projectId =
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "wezturn-portfolio";

  try {
    const { payload } = await jwtVerify(token, FIREBASE_JWKS, {
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
    });

    const uid = typeof payload.sub === "string" ? payload.sub : "";
    if (!uid) return null;

    const email = typeof payload.email === "string" ? payload.email : undefined;
    const isAdminClaim =
      payload.admin === true ||
      payload.role === "admin" ||
      Boolean(
        process.env.ADMIN_ALLOWLIST_EMAILS &&
          email &&
          process.env.ADMIN_ALLOWLIST_EMAILS.split(",")
            .map((s) => s.trim().toLowerCase())
            .includes(email.toLowerCase())
      );

    return { uid, email, isAdminClaim };
  } catch {
    return null;
  }
}
