import type { Metadata } from "next";
import { Suspense } from "react";
import { EnTeteAdmin, PiedAdmin } from "@/app/admin/en-tete";
import { Couronne } from "@/app/couronne";
import { calculerClassement } from "@/lib/classement";
import { emailsConfigures, lireEnvois, type Envoi } from "@/lib/emails";
import { lireNotes } from "@/lib/lecture-notes";
import { lireParticipants } from "@/lib/participants";
import { BoutonEnvoi } from "./bouton-envoi";

export const metadata: Metadata = {
  title: "E-mails — Le Four du Canal",
  robots: { index: false, follow: false },
};

const nomsTypes: Record<Envoi["type"], string> = {
  confirmation: "Confirmation d'inscription",
  rappel: "Rappel",
  resultats: "Résultats",
};

// Temps laissé à un envoi groupé (environ 1 seconde par inscrit).
export const maxDuration = 120;

export default function PageEmails() {
  return (
    <>
      <EnTeteAdmin actuelle="/admin/emails" />
      <main className="conteneur flex flex-col gap-6 pt-8 pb-12 md:pt-12">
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
          Le rappel et les résultats partent avec les boutons ci-dessous, à tous
          les inscrits.
        </p>
        <Suspense fallback={<p>Chargement…</p>}>
          <Envois />
        </Suspense>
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

async function Envois() {
  const [participants, notes, envois] = await Promise.all([
    lireParticipants(),
    lireNotes(),
    lireEnvois(),
  ]);
  if (!participants || !notes) {
    return (
      <p role="alert" className="carte text-erreur">
        Les envois sont momentanément indisponibles. Veuillez recharger la page
        dans quelques minutes.
      </p>
    );
  }

  const { classees, provisoire } = calculerClassement(participants, notes);
  const nombre = participants.length;
  const sansInscrit =
    nombre === 0 ? "Aucun inscrit pour le moment." : undefined;
  const blocageResultats =
    sansInscrit ??
    (provisoire || classees.length === 0
      ? "Disponible quand toutes les galettes déposées sont complètement notées."
      : undefined);

  // Le dernier envoi de chaque type, d'après l'historique.
  const dernier = (type: Envoi["type"]) => {
    const envoi = envois?.find((e) => e.type === type);
    return envoi
      ? `Dernier envoi : ${dateEnvoi(envoi.envoye_le)}.`
      : "Pas encore envoyé.";
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section className="carte flex flex-col gap-3">
        <h2 className="text-2xl">Rappel</h2>
        <p className="text-base">
          À envoyer la veille du concours : heure de dépôt, adresse et conseils
          de transport.
        </p>
        <p className="texte-petit text-texte-doux">{dernier("rappel")}</p>
        <BoutonEnvoi
          type="rappel"
          libelle="Envoyer le rappel"
          nombre={nombre}
          blocage={sansInscrit}
        />
      </section>
      <section className="carte flex flex-col gap-3">
        <h2 className="text-2xl">Résultats</h2>
        <p className="text-base">
          Le podium avec les prix, et le résultat de chaque participant.
        </p>
        <p className="texte-petit text-texte-doux">{dernier("resultats")}</p>
        <BoutonEnvoi
          type="resultats"
          libelle="Envoyer les résultats"
          nombre={nombre}
          blocage={blocageResultats}
        />
      </section>
    </div>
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
        {dateEnvoi(envoi.envoye_le)}
      </p>
      {envoi.erreur && (
        <p className="texte-petit">Message technique : {envoi.erreur}</p>
      )}
    </li>
  );
}

// Heure de Paris, quel que soit l'endroit où tourne le serveur.
function dateEnvoi(date: string) {
  return new Date(date).toLocaleString("fr-FR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Europe/Paris",
  });
}
