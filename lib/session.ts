import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import {
  compteConfigure,
  estOrganisatrice,
  serviceComptes,
} from "@/lib/compte";

export async function ouvrirComptes() {
  const boite = await cookies();
  return serviceComptes({
    getAll: () => boite.getAll(),
    setAll: (nouveaux) => {
      try {
        for (const { name, value, options } of nouveaux) {
          boite.set(name, value, options);
        }
      } catch {
        // Une page n'a pas le droit d'écrire un cookie : proxy.ts s'en charge.
      }
    },
  });
}

// À appeler au début de chaque lecture et de chaque action de l'outil.
// Supabase confirme l'identité ; sinon, retour à la page de connexion.
export const exigerOrganisatrice = cache(async (): Promise<void> => {
  await connection(); // Contrôle refait à chaque visite.
  if (!compteConfigure()) redirect("/admin/connexion");

  const { data } = await (await ouvrirComptes()).auth.getUser();
  if (!estOrganisatrice(data.user?.email)) redirect("/admin/connexion");
});
