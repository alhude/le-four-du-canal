import type { Metadata } from "next";
import { Suspense } from "react";
import { EnTeteAdmin } from "@/app/admin/en-tete";
import { concours } from "@/lib/concours";
import { lireNotes } from "@/lib/lecture-notes";
import { compterNotes, NOTES_PAR_GALETTE } from "@/lib/notes";
import { lireParticipants, type Participant } from "@/lib/participants";
import { garnitures } from "@/lib/validation";
import { ActionsParticipant } from "./actions-participant";

export const metadata: Metadata = {
  title: "Participants — Le Four du Canal",
  robots: { index: false, follow: false },
};

// Nombre de notes saisies par participant. Null si la lecture a échoué.
type Compteurs = Map<string, number> | null;

export default function PageParticipants() {
  return (
    <>
      <EnTeteAdmin />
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
  const [participants, notes] = await Promise.all([
    lireParticipants(),
    lireNotes(),
  ]);

  if (!participants) {
    return (
      <p role="alert" className="carte text-erreur">
        La liste est momentanément indisponible. Veuillez recharger la page dans
        quelques minutes.
      </p>
    );
  }

  const compteurs: Compteurs =
    notes &&
    new Map(
      participants.map((p) => [
        p.id,
        compterNotes(notes.filter((n) => n.participant_id === p.id)),
      ]),
    );
  const notees = compteurs
    ? [...compteurs.values()].filter((n) => n === NOTES_PAR_GALETTE).length
    : 0;
  const deposees = participants.filter((p) => p.galette_deposee).length;
  return (
    <>
      <p>
        <strong>
          {participants.length} / {concours.placesMax}
        </strong>{" "}
        {participants.length > 1 ? "inscrits" : "inscrit"} · {deposees}{" "}
        {deposees > 1 ? "galettes déposées" : "galette déposée"}
        {compteurs && (
          <>
            {" "}
            · {notees} {notees > 1 ? "galettes notées" : "galette notée"}
          </>
        )}
      </p>
      {!compteurs && (
        <p role="alert" className="carte text-erreur">
          Les notes du jury sont momentanément indisponibles.
        </p>
      )}
      {participants.length === 0 ? (
        <p className="carte">Aucun inscrit pour le moment.</p>
      ) : (
        <>
          <Cartes participants={participants} compteurs={compteurs} />
          <Tableau participants={participants} compteurs={compteurs} />
        </>
      )}
    </>
  );
}

// Téléphone et tablette : une carte par participant.
function Cartes({
  participants,
  compteurs,
}: {
  participants: Participant[];
  compteurs: Compteurs;
}) {
  return (
    <ul className="grid gap-4 text-base md:grid-cols-2 lg:hidden">
      {participants.map((p) => (
        <li key={p.id} className="carte flex min-w-0 flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl break-words">
              {p.prenom} {p.nom}
            </h2>
            <Badges participant={p} notes={compteurs?.get(p.id)} />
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
            aDesNotes={(compteurs?.get(p.id) ?? 0) > 0}
          />
        </li>
      ))}
    </ul>
  );
}

// Ordinateur : un tableau.
function Tableau({
  participants,
  compteurs,
}: {
  participants: Participant[];
  compteurs: Compteurs;
}) {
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
                  <Badges participant={p} notes={compteurs?.get(p.id)} />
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
                  aDesNotes={(compteurs?.get(p.id) ?? 0) > 0}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Badges({
  participant,
  notes,
}: {
  participant: Participant;
  notes?: number;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {participant.est_mineur && <span className="badge">Mineur</span>}
      {participant.galette_deposee && <span className="badge">Déposée</span>}
      {notes !== undefined && (
        <span className="badge">
          {notes === NOTES_PAR_GALETTE
            ? "Notée"
            : `${notes} / ${NOTES_PAR_GALETTE} notes`}
        </span>
      )}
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
