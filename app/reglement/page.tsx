import type { Metadata } from "next";
import Link from "next/link";
import { EnTeteSimple } from "@/app/en-tete-simple";
import { boutique, concours, criteres, prix } from "@/lib/concours";

export const metadata: Metadata = {
  title: "Règlement du concours — Le Four du Canal",
};

export default function PageReglement() {
  return (
    <>
      <EnTeteSimple />
      <main className="conteneur pt-4 pb-12">
        <div className="mx-auto flex max-w-[720px] flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="sur-titre">Concours de galettes des rois</p>
            <h1>Règlement du concours</h1>
          </div>
          <p className="bandeau-info">
            Projet de formation : ce règlement est un texte simple, sans
            validation juridique. La boutique et ses coordonnées sont fictives.
          </p>

          <Article titre="1. Participation">
            <p>
              Le concours est gratuit et réservé aux amateurs, majeurs ou
              mineurs. Chaque personne présente une seule galette et
              s&apos;inscrit avec sa propre adresse e-mail.
            </p>
            <p>
              Un mineur doit avoir l&apos;autorisation d&apos;un parent, dont le
              nom et l&apos;e-mail sont demandés.
            </p>
          </Article>

          <Article titre="2. Inscription">
            <p>
              Le concours compte {concours.placesMax} places. Les inscriptions
              se terminent le {concours.cloture} (heure de Paris), ou dès que
              toutes les places sont prises. Il n&apos;y a pas de liste
              d&apos;attente.
            </p>
            <p>
              Pour vous désinscrire, contactez la boutique à l&apos;adresse{" "}
              {boutique.email}.
            </p>
          </Article>

          <Article titre="3. Déroulé">
            <p>
              {concours.date}, à la boutique : dépôt des galettes à 10 h,
              dégustation du jury à 14 h, résultats à 17 h.
            </p>
          </Article>

          <Article titre="4. Notation">
            <p>Trois jurés notent chaque galette de 0 à 10 sur 4 critères :</p>
            <ul className="list-disc pl-6">
              {criteres.map((critere) => (
                <li key={critere}>{critere}</li>
              ))}
            </ul>
            <p>
              Le total, sur 40, est la somme des moyennes des trois jurés pour
              chaque critère. En cas d&apos;égalité, le meilleur score en goût
              l&apos;emporte.
            </p>
          </Article>

          <Article titre="5. Prix">
            <ul className="flex flex-col gap-2">
              {prix.map((lot) => (
                <li key={lot.rang}>
                  <strong>{lot.rang} :</strong> {lot.texte}
                </li>
              ))}
            </ul>
          </Article>

          <Article titre="6. Vos données">
            <p>
              Nous enregistrons votre prénom, votre nom, votre e-mail, votre
              téléphone, le nom et la garniture de votre galette. Pour un
              mineur, nous enregistrons aussi le nom et l&apos;e-mail d&apos;un
              parent.
            </p>
            <p>
              Votre e-mail sert aussi à vous envoyer les messages du concours,
              avec le service Resend. Pendant les essais, ces messages arrivent
              uniquement chez la développeuse du site.
            </p>
            <p>
              Ces données servent uniquement à organiser le concours. En dehors
              de ces essais, seule l&apos;organisatrice y a accès, et elle les
              supprime un mois après l&apos;événement. Pour les consulter, les
              corriger ou les faire supprimer avant, écrivez à {boutique.email}.
            </p>
          </Article>

          <Link href="/#inscription" className="btn-secondaire">
            Aller au formulaire d&apos;inscription
          </Link>
        </div>
      </main>
    </>
  );
}

function Article({
  titre,
  children,
}: {
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3 break-words">
      <h2>{titre}</h2>
      {children}
    </section>
  );
}
