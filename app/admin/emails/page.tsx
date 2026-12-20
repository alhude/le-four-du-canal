import type { Metadata } from "next";
import { Suspense } from "react";
import { EnTeteAdmin, PiedAdmin } from "@/app/admin/en-tete";
import { Couronne } from "@/app/couronne";
import { emailsConfigures, lireEnvois, type Envoi } from "@/lib/emails";

export const metadata: Metadata = {
  title: "E-mails — Le Four du Canal",
  robots: { index: false, follow: false },
};

const nomsTypes: Record<Envoi["type"], string> = {
  confirmation: "Confirmation d'inscription",
  rappel: "Rappel",
  resultats: "Résultats",
};

export default function PageEmails() {
  return (
    <>
      <EnTeteAdmin actuelle="/admin/emails" />
      <main className="conteneur flex flex-col gap-6 pt-4 pb-12">
        <h1>E-mails</h1>
        <p className="bandeau-info">
          <Couronne />
          <span>
            <strong>Mode test :</strong> les e-mails sont envoyés uniquement à
            l&apos;adresse de la développeuse. Les participants ne les reçoivent
            pas.
          </span>
        </p>
        <p>
          L&apos;e-mail de confirmation part tout seul après chaque inscription.
        </p>
        <section className="flex flex-col gap-4">
          <h2>Historique des envois</h2>
          {/* Suspense : texte d'attente pendant la lecture de l'historique. */}
          <Suspense fallback={<p>Chargement de l&apos;historique…</p>}>
            <Historique />
          </Suspense>
        </section>
      </main>
      <PiedAdmin />
    </>
  );
}

async function Historique() {
  const envois = await lireEnvois();
  return (
    <>
      {!emailsConfigures() && (
        <p role="alert" className="carte text-erreur">
          L&apos;envoi d&apos;e-mails n&apos;est pas encore réglé sur ce site :
          aucun e-mail ne part.
        </p>
      )}
      {!envois ? (
        <p role="alert" className="carte text-erreur">
          L&apos;historique est momentanément indisponible. Veuillez recharger
          la page dans quelques minutes.
        </p>
      ) : envois.length === 0 ? (
        <p className="carte">Aucun envoi pour le moment.</p>
      ) : (
        <ul className="carte flex flex-col text-base">
          {envois.map((envoi) => (
            <LigneEnvoi key={envoi.id} envoi={envoi} />
          ))}
        </ul>
      )}
    </>
  );
}

function LigneEnvoi({ envoi }: { envoi: Envoi }) {
  const reussi = envoi.statut === "envoye";
  return (
    <li className="flex flex-col gap-1 border-t border-sable py-4 [overflow-wrap:anywhere] first:border-t-0 first:pt-0 last:pb-0">
      <p className="flex flex-wrap items-center justify-between gap-2">
        <strong>{nomsTypes[envoi.type]}</strong>
        <span
          className={`font-semibold ${reussi ? "text-succes" : "text-erreur"}`}
        >
          {reussi ? "Envoyé (mode test)" : "Erreur"}
        </span>
      </p>
      <p>
        {envoi.participants.prenom} {envoi.participants.nom}
      </p>
      <p>{envoi.destinataire}</p>
      <p className="texte-petit text-texte-doux">
        {new Date(envoi.envoye_le).toLocaleString("fr-FR", {
          dateStyle: "short",
          timeStyle: "short",
          timeZone: "Europe/Paris",
        })}
      </p>
      {envoi.erreur && (
        <p className="texte-petit">Message technique : {envoi.erreur}</p>
      )}
    </li>
  );
}
