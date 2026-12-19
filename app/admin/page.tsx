import type { Metadata } from "next";
import { Suspense } from "react";
import { seDeconnecter } from "@/app/admin/actions";
import { Couronne } from "@/app/couronne";
import { boutique, concours } from "@/lib/concours";
import { lireParticipants, type Participant } from "@/lib/participants";
import { garnitures } from "@/lib/validation";
import { ActionsParticipant } from "./actions-participant";

export const metadata: Metadata = {
  title: "Participants — Le Four du Canal",
  robots: { index: false, follow: false },
};

export default function PageParticipants() {
  return (
    <>
      <header className="conteneur flex flex-wrap items-center justify-between gap-3 py-3">
        <p className="inline-flex items-center gap-2 font-titre text-xl font-semibold">
          <Couronne />
          {boutique.nom}
        </p>
        <form action={seDeconnecter}>
          <button type="submit" className="btn-secondaire text-base">
            Se déconnecter
          </button>
        </form>
      </header>
      <main className="conteneur flex flex-col gap-6 pt-4 pb-12">
        <h1>Participants</h1>
        {/* Suspense : texte d'attente pendant la lecture de la liste. */}
        <Suspense fallback={<p>Chargement de la liste…</p>}>
          <Liste />
        </Suspense>
      </main>
    </>
  );
}

async function Liste() {
  const participants = await lireParticipants();

  if (!participants) {
    return (
      <p role="alert" className="carte text-erreur">
        La liste est momentanément indisponible. Veuillez recharger la page dans
        quelques minutes.
      </p>
    );
  }

  const deposees = participants.filter((p) => p.galette_deposee).length;
  return (
    <>
      <p>
        <strong>
          {participants.length} / {concours.placesMax}
        </strong>{" "}
        {participants.length > 1 ? "inscrits" : "inscrit"} · {deposees}{" "}
        {deposees > 1 ? "galettes déposées" : "galette déposée"}
      </p>
      {participants.length === 0 ? (
        <p className="carte">Aucun inscrit pour le moment.</p>
      ) : (
        <>
          <Cartes participants={participants} />
          <Tableau participants={participants} />
        </>
      )}
    </>
  );
}

// Téléphone et tablette : une carte par participant.
function Cartes({ participants }: { participants: Participant[] }) {
  return (
    <ul className="grid gap-4 text-base md:grid-cols-2 lg:hidden">
      {participants.map((p) => (
        <li key={p.id} className="carte flex min-w-0 flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl break-words">
              {p.prenom} {p.nom}
            </h2>
            <Badges participant={p} />
          </div>
          <div className="break-words">
            <p>
              <strong>{p.nom_galette}</strong>
            </p>
            <p>Garniture : {texteGarniture(p.garniture)}</p>
          </div>
          <Contact participant={p} />
          <p className="texte-petit text-texte-doux">
            Inscription : {dateInscription(p.cree_le)}
          </p>
          <ActionsParticipant
            id={p.id}
            nom={`${p.prenom} ${p.nom}`}
            deposee={p.galette_deposee}
          />
        </li>
      ))}
    </ul>
  );
}

// Ordinateur : un tableau.
function Tableau({ participants }: { participants: Participant[] }) {
  const titre = "px-4 py-3 text-left";
  const cellule = "px-4 py-4 align-top [overflow-wrap:anywhere]";
  return (
    <div className="carte hidden p-0 lg:block">
      <table className="w-full text-base">
        <thead className="texte-petit">
          <tr>
            <th className={titre}>Participant</th>
            <th className={titre}>Galette</th>
            <th className={titre}>Garniture</th>
            <th className={titre}>Contact</th>
            <th className={titre}>Inscription</th>
            <th className={titre}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {participants.map((p) => (
            <tr key={p.id} className="border-t border-sable">
              <td className={cellule}>
                <div className="flex flex-col gap-2">
                  <strong>
                    {p.prenom} {p.nom}
                  </strong>
                  <Badges participant={p} />
                </div>
              </td>
              <td className={cellule}>{p.nom_galette}</td>
              <td className={cellule}>{texteGarniture(p.garniture)}</td>
              <td className={cellule}>
                <Contact participant={p} />
              </td>
              <td className={cellule}>{dateInscription(p.cree_le)}</td>
              <td className={cellule}>
                <ActionsParticipant
                  id={p.id}
                  nom={`${p.prenom} ${p.nom}`}
                  deposee={p.galette_deposee}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Badges({ participant }: { participant: Participant }) {
  if (!participant.est_mineur && !participant.galette_deposee) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {participant.est_mineur && <span className="badge">Mineur</span>}
      {participant.galette_deposee && <span className="badge">Déposée</span>}
    </div>
  );
}

function Contact({ participant: p }: { participant: Participant }) {
  return (
    <div className="[overflow-wrap:anywhere]">
      <p>{p.email}</p>
      <p>{p.telephone.replace(/(\d{2})(?=\d)/g, "$1 ")}</p>
      {p.est_mineur && (
        <p className="texte-petit mt-2 text-texte-doux">
          Parent : {p.parent_nom}, {p.parent_email}
        </p>
      )}
    </div>
  );
}

function texteGarniture(valeur: string) {
  return garnitures.find((g) => g.valeur === valeur)?.texte ?? valeur;
}

// Heure de Paris, quel que soit l'endroit où tourne le serveur.
function dateInscription(date: string) {
  return new Date(date).toLocaleString("fr-FR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Europe/Paris",
  });
}
