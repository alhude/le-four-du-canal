import "server-only"; // Empêche ce fichier, et donc la clé secrète, d'arriver dans le navigateur.
import { createClient } from "@supabase/supabase-js";

// Ouvre la connexion à la base de données avec les réglages de .env.local.
export function connexionBase() {
  const url = process.env.SUPABASE_URL;
  const cle = process.env.SUPABASE_SECRET_KEY;
  if (!url || !cle) {
    throw new Error(
      "SUPABASE_URL ou SUPABASE_SECRET_KEY manque dans .env.local",
    );
  }
  return createClient(url, cle, { auth: { persistSession: false } });
}
