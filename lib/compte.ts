import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";

// Réglages de la connexion de l'organisatrice (US7).
// Ce fichier sert au portier (proxy.ts) et aux pages (lib/session.ts).

export function compteConfigure() {
  return Boolean(
    process.env.SUPABASE_URL &&
      process.env.SUPABASE_PUBLISHABLE_KEY &&
      process.env.ORGANISATRICE_EMAIL?.trim(),
  );
}

// Un seul compte a accès à l'outil : celui de ORGANISATRICE_EMAIL.
export function estOrganisatrice(email: unknown) {
  const attendu = process.env.ORGANISATRICE_EMAIL?.trim().toLowerCase();
  return (
    Boolean(attendu) &&
    typeof email === "string" &&
    email.toLowerCase() === attendu
  );
}

// Ouvre le service de comptes de Supabase. La connexion est gardée dans un cookie.
export function serviceComptes(lectureCookies: CookieMethodsServer) {
  const url = process.env.SUPABASE_URL;
  const cle = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !cle) {
    throw new Error(
      "SUPABASE_URL ou SUPABASE_PUBLISHABLE_KEY manque dans .env.local",
    );
  }
  return createServerClient(url, cle, {
    cookies: lectureCookies,
    cookieOptions: {
      httpOnly: true, // Le cookie reste illisible pour le code du navigateur.
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    },
  });
}
