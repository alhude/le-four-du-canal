import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EnTeteAdmin, PiedAdmin } from "@/app/admin/en-tete";
import { concours } from "@/lib/concours";
import { lireNotes } from "@/lib/lecture-notes";
import {
  compterNotes,
  etatNotes,
  NOTES_PAR_GALETTE,
  type EtatNotes,
} from "@/lib/notes";
import { lireParticipants, type Participant } from "@/lib/participants";
import { garnitures } from "@/lib/validation";
import { ActionsParticipant } from "./actions-participant";
import { FiltreMobile } from "./filtre-mobile";

export const metadata: Metadata = {
  title: "Participants — Le Four du Canal",
  robots: { index: false, follow: false },
};

// Nombre de notes saisies par participant. Null si la lecture a échoué.
type Compteurs = Map<string, number> | null;

// Filtre de la liste selon les notes (US15). « titre » : titre de la liste.
type Filtre = "toutes" | EtatNotes;
const filtres: { valeur: Filtre; nom: string; titre: string; vide: string }[] =
  [
    {
      valeur: "toutes",
      nom: "Toutes",
      titre: "Toutes les galettes",
      vide: "Aucun inscrit pour le moment.",
    },
    {
      valeur: "completes",
      nom: "Complètement notées",
      titre: "Galettes complètement notées",
      vide: "Aucune galette n'est encore complètement notée.",
    },
    {
      valeur: "partielles",
      nom: "Partiellement notées",
      titre: "Galettes partiellement notées",
      vide: "Aucune galette n'est partiellement notée.",
    },
    {
      valeur: "aucune",
      nom: "Non notées",
      titre: "Galettes non notées",
      vide: "Toutes les galettes ont au moins une note.",
    },
  ];

// L'adresse peut être modifiée à la main : une valeur inconnue affiche tout.
function lireFiltre(valeur?: string | string[]): Filtre {
  return filtres.find((f) => f.valeur === valeur)?.valeur ?? "toutes";
}

export default function PageParticipants({
  searchParams,
}: PageProps<"/admin">) {
  return (
    <>
      <EnTeteAdmin actuelle="/admin" />
      <main className="conteneur flex flex-col gap-6 pt-8 pb-12 md:pt-12">
        <h1>Participants</h1>
        {/* Suspense : texte d'attente pendant la lecture de la liste. */}
        <Suspense fallback={<p>Chargement de la liste…</p>}>
          {/* « notee » : la galette dont on vient de finir les notes. */}
          {searchParams.then(({ notee, notes }) => (
            <Liste notee={notee} filtre={lireFiltre(notes)} />
          ))}
        </Suspense>
      </main>
      <PiedAdmin />
    </>
  );
}

async function Liste({
  notee,
  filtre,
}: {
  notee?: string | string[];
  filtre: Filtre;
}) {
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
      {compteurs && (
        <Confirmation
          participants={participants}
          compteurs={compteurs}
          notee={notee}
        />
      )}
      {participants.length === 0 ? (
        <p className="carte">Aucun inscrit pour le moment.</p>
      ) : (
        <ListeFiltree
          participants={participants}
          compteurs={compteurs}
          filtre={filtre}
        />
      )}
    </>
  );
}

// Boutons du filtre, puis la liste des galettes qui correspondent.
// Sans les notes (lecture échouée), le filtre est masqué et tout est affiché.
function ListeFiltree({
  participants,
  compteurs,
  filtre,
}: {
  participants: Participant[];
  compteurs: Compteurs;
  filtre: Filtre;
}) {
  if (!compteurs) {
    return (
      <>
        <Cartes participants={participants} compteurs={compteurs} />
        <Tableau participants={participants} compteurs={compteurs} />
      </>
    );
  }

  const correspond = (p: Participant, f: Filtre) =>
    f === "toutes" || etatNotes(compteurs.get(p.id) ?? 0) === f;
  const choisi = filtres.find((f) => f.valeur === filtre) ?? filtres[0];
  const affiches = participants.filter((p) => correspond(p, filtre));
  const compter = (f: Filtre) =>
    participants.filter((p) => correspond(p, f)).length;

  return (
    <>
      {/* Téléphone : liste déroulante. Tablette et ordinateur : boutons. */}
      <FiltreMobile
        actuel={filtre}
        options={filtres.map((f) => ({
          valeur: f.valeur,
          nom: f.nom,
          nombre: compter(f.valeur),
        }))}
      />
      <nav aria-label="Filtrer selon les notes" className="hidden md:block">
        <ul className="flex flex-wrap gap-2">
          {filtres.map((f) => {
            const actif = f.valeur === filtre;
            return (
              <li key={f.valeur}>
                <Link
                  href={
                    f.valeur === "toutes"
                      ? "/admin"
                      : `/admin?notes=${f.valeur}`
                  }
                  aria-current={actif ? "true" : undefined}
                  className={`${actif ? "btn-principal" : "btn-secondaire"} min-h-11 px-4 text-base`}
                >
                  {f.nom} ({compter(f.valeur)})
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <h2>
        {choisi.titre} ({affiches.length})
      </h2>
      {affiches.length === 0 ? (
        <div className="carte flex flex-col items-start gap-4 text-base">
          <p>{choisi.vide}</p>
          <Link href="/admin" className="btn-secondaire min-h-11 px-4">
            Afficher toutes les galettes
          </Link>
        </div>
      ) : (
        <>
          <Cartes participants={affiches} compteurs={compteurs} />
          <Tableau participants={affiches} compteurs={compteurs} />
        </>
      )}
    </>
  );
}

// Après la dernière note d'une galette : confirme l'enregistrement et propose
// la prochaine galette déposée qui attend encore des notes.
function Confirmation({
  participants,
  compteurs,
  notee,
}: {
  participants: Participant[];
  compteurs: Map<string, number>;
  notee?: string | string[];
}) {
  const position = participants.findIndex((p) => p.id === notee);
  const galette = participants[position];
  // Rien n'est annoncé si les 12 notes ne sont pas vraiment dans la base.
  if (!galette || compteurs.get(galette.id) !== NOTES_PAR_GALETTE) return null;

  const suivante = [
    ...participants.slice(position + 1),
    ...participants.slice(0, position),
  ].find(
    (p) => p.galette_deposee && (compteurs.get(p.id) ?? 0) < NOTES_PAR_GALETTE,
  );
  return (
    <div className="carte flex flex-col items-start gap-4 text-base [overflow-wrap:anywhere]">
      <p role="status" className="font-semibold text-succes">
        Notes enregistrées : la galette de {galette.prenom} {galette.nom} est
        complètement notée.
      </p>
      {suivante ? (
        <Link
          href={`/admin/notes/${suivante.id}`}
          className="btn-principal py-2"
        >
          Noter la suivante : {suivante.prenom} {suivante.nom}
        </Link>
      ) : (
        <p>
          Toutes les galettes déposées sont notées.{" "}
          <Link href="/admin/classement">Voir le classement</Link>
        </p>
      )}
    </div>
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
            <h3 className="text-xl break-words">
              {p.prenom} {p.nom}
            </h3>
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
          {notes === NOTES_PAR_GALETTE && "Notée : "}
          {notes} / {NOTES_PAR_GALETTE} notes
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
