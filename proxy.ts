import { NextResponse, type NextRequest } from "next/server";
import {
  compteConfigure,
  estOrganisatrice,
  serviceComptes,
} from "@/lib/compte";

// Le « portier » : il passe avant chaque page de l'outil.
// Il prolonge la connexion et renvoie les inconnus vers la page de connexion.
// Les pages et les actions revérifient ensuite elles-mêmes (lib/session.ts).
export async function proxy(requete: NextRequest) {
  if (requete.nextUrl.pathname === "/admin/connexion") {
    return NextResponse.next();
  }

  const versConnexion = () =>
    NextResponse.redirect(new URL("/admin/connexion", requete.url));
  if (!compteConfigure()) return versConnexion();

  let reponse = NextResponse.next({ request: requete });
  const comptes = serviceComptes({
    getAll: () => requete.cookies.getAll(),
    setAll: (nouveaux, entetes) => {
      // La page qui suit doit voir la connexion prolongée…
      for (const { name, value } of nouveaux) requete.cookies.set(name, value);
      reponse = NextResponse.next({ request: requete });
      // … et le navigateur doit la garder.
      for (const { name, value, options } of nouveaux) {
        reponse.cookies.set(name, value, options);
      }
      for (const [nom, valeur] of Object.entries(entetes)) {
        reponse.headers.set(nom, valeur);
      }
    },
  });

  const { data } = await comptes.auth.getClaims();
  // Les actions (envois POST) font leur propre contrôle et leur redirection.
  if (requete.method === "GET" && !estOrganisatrice(data?.claims.email)) {
    return versConnexion();
  }
  return reponse;
}

export const config = { matcher: "/admin/:path*" };
