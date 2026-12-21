import type { Metadata } from "next";
import { Suspense } from "react";
import { EnTeteAdmin, PiedAdmin } from "@/app/admin/en-tete";
import { Couronne } from "@/app/couronne";
import {
  calculerClassement,
  type GaletteClassee,
  type GaletteNonClassee,
} from "@/lib/classement";
import { prix } from "@/lib/concours";
import { lireNotes } from "@/lib/lecture-notes";
import { texteRang as ecrireRang } from "@/lib/modeles-email";
import { criteresNotes } from "@/lib/notes";
import { lireParticipants } from "@/lib/participants";

export const metadata: Metadata = {
  title: "Classement — Le Four du Canal",
  robots: { index: false, follow: false },
};

export default function PageClassement() {
  return (
    <>
      <EnTeteAdmin actuelle="/admin/classement" />
      <main className="conteneur flex flex-col gap-6 pt-8 pb-12 md:pt-12">
        <h1>Classement</h1>
        {/* Suspense : texte d'attente pendant la lecture des notes. */}
        <Suspense fallback={<p>Calcul du classement…</p>}>
          <Resultats />
        </Suspense>
      </main>
      <PiedAdmin />
    </>
  );
}

async function Resultats() {
  const [participants, notes] = await Promise.all([
    lireParticipants(),
    lireNotes(),
  ]);
  if (!participants || !notes) {
    return (
      <p role="alert" className="carte text-erreur">
        Le classement est momentanément indisponible. Veuillez recharger la page
        dans quelques minutes.
      </p>
    );
  }

  const { classees, nonClassees, provisoire } = calculerClassement(
    participants,
    notes,
  );
  const podium = classees.filter((c) => c.rang <= prix.length);

  return (
    <>
      <p>
        Total sur 40 : somme des moyennes des trois jurés pour chaque critère.
        En cas d&apos;égalité, la meilleure moyenne en goût passe devant.
      </p>
      {provisoire && (
        <p className="bandeau-info">
          <Couronne />
          <span>
            <strong>Classement provisoire :</strong> des galettes déposées ne
            sont pas encore complètement notées.
          </span>
        </p>
      )}
      {!provisoire && classees.length > 0 && (
        <p className="font-semibold text-succes">
          Toutes les galettes déposées sont notées.
        </p>
      )}
      {podium.some((c) => c.exAequo) && (
        <p className="bandeau-info">
          <Couronne />
          <span>
            <strong>Égalité parfaite sur le podium :</strong> même total et même
            moyenne en goût. L&apos;attribution des prix est à décider avec le
            jury.
          </span>
        </p>
      )}

      {classees.length === 0 ? (
        <p className="carte">
          Aucune galette n&apos;est encore complètement notée.
        </p>
      ) : (
        <>
          <section className="flex flex-col gap-4">
            <h2>Podium</h2>
            <Podium galettes={podium} />
          </section>
          <section className="flex flex-col gap-4">
            <h2>Classement complet</h2>
            <Cartes galettes={classees} />
            <Tableau galettes={classees} />
          </section>
        </>
      )}

      {nonClassees.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2>Non classées</h2>
          <NonClassees galettes={nonClassees} />
        </section>
      )}
    </>
  );
}

function Podium({ galettes }: { galettes: GaletteClassee[] }) {
  return (
    <ol className="grid gap-4 text-base lg:grid-cols-3">
      {galettes.map((c) => (
        <li
          key={c.galette.id}
          className="carte flex min-w-0 flex-col gap-3 border-t-4 border-dore [overflow-wrap:anywhere]"
        >
          <p className="font-titre text-[28px] leading-none uppercase">{texteRang(c)}</p>
          <div>
            <h3>{c.galette.nom_galette}</h3>
            <p>
              {c.galette.prenom} {c.galette.nom}
            </p>
          </div>
          <p>
            <strong>{nombre(c.total)} / 40</strong>
          </p>
          <p>
            {c.exAequo
              ? "Prix : à décider avec le jury."
              : `Prix : ${prix[c.rang - 1].texte}`}
          </p>
        </li>
      ))}
    </ol>
  );
}

// Téléphone et tablette : une carte par galette.
function Cartes({ galettes }: { galettes: GaletteClassee[] }) {
  return (
    <ol className="grid gap-4 text-base md:grid-cols-2 lg:hidden">
      {galettes.map((c) => (
        <li
          key={c.galette.id}
          className="carte flex min-w-0 flex-col gap-3 [overflow-wrap:anywhere]"
        >
          <div>
            <h3>
              {texteRang(c)} : {c.galette.nom_galette}
            </h3>
            <p>
              {c.galette.prenom} {c.galette.nom}
            </p>
          </div>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
            {criteresNotes.map((critere, i) => (
              <div key={critere.cle} className="contents">
                <dt>{critere.nom}</dt>
                <dd className="text-right">{nombre(c.moyennes[i])}</dd>
              </div>
            ))}
            <div className="contents font-semibold">
              <dt>Total sur 40</dt>
              <dd className="text-right">{nombre(c.total)}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ol>
  );
}

// Ordinateur : un tableau.
function Tableau({ galettes }: { galettes: GaletteClassee[] }) {
  const cellule = "px-4 py-4 [overflow-wrap:anywhere]";
  const chiffre = "px-4 py-4 text-right tabular-nums";
  return (
    <div className="carte hidden p-0 lg:block">
      <table className="w-full text-base">
        <thead className="texte-petit">
          <tr>
            <th className="px-4 py-3 text-left">Rang</th>
            <th className="px-4 py-3 text-left">Galette</th>
            <th className="px-4 py-3 text-left">Participant</th>
            {criteresNotes.map((critere) => (
              <th key={critere.cle} className="px-4 py-3 text-right">
                {critere.nom}
              </th>
            ))}
            <th className="px-4 py-3 text-right">Total sur 40</th>
          </tr>
        </thead>
        <tbody>
          {galettes.map((c) => (
            <tr key={c.galette.id} className="border-t border-sable">
              <td className="px-4 py-4 font-semibold">{texteRang(c)}</td>
              <td className={cellule}>{c.galette.nom_galette}</td>
              <td className={cellule}>
                {c.galette.prenom} {c.galette.nom}
              </td>
              {criteresNotes.map((critere, i) => (
                <td key={critere.cle} className={chiffre}>
                  {nombre(c.moyennes[i])}
                </td>
              ))}
              <td className={`${chiffre} font-semibold`}>{nombre(c.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function NonClassees({ galettes }: { galettes: GaletteNonClassee[] }) {
  return (
    <ul className="carte flex flex-col gap-4 text-base">
      {galettes.map(({ galette, raison }) => (
        <li
          key={galette.id}
          className="flex flex-wrap items-center justify-between gap-2"
        >
          <span className="min-w-0 [overflow-wrap:anywhere]">
            <strong>{galette.nom_galette}</strong>, {galette.prenom}{" "}
            {galette.nom}
          </span>
          <span className="badge">{raison}</span>
        </li>
      ))}
    </ul>
  );
}

function texteRang({ rang, exAequo }: GaletteClassee) {
  return ecrireRang(rang, exAequo);
}

// 33.666… devient « 33,7 ».
function nombre(valeur: number) {
  return valeur.toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}
