import Image from "next/image";
import { Suspense } from "react";
import { Couronne } from "@/app/couronne";
import { FormulaireInscription } from "@/app/formulaire-inscription";
import { PlacesRestantes } from "@/app/places-restantes";
import {
  boutique,
  concours,
  criteres,
  deroule,
  faq,
  jury,
  prix,
} from "@/lib/concours";
import { lireEtatInscriptions } from "@/lib/places";

// Page d'accueil du concours (US1 et US2).
// Chaque section est un petit bloc, dans l'ordre d'affichage.
// Les textes modifiables sont dans lib/concours.ts.
export default function PageAccueil() {
  return (
    <>
      <EnTete />
      <main>
        <Accueil />
        <Deroule />
        <CriteresEtJury />
        <Prix />
        <Inscription />
        <Faq />
        <InfosPratiques />
      </main>
      <PiedDePage />
    </>
  );
}

const liens = [
  { href: "#deroule", texte: "Déroulé" },
  { href: "#criteres", texte: "Critères" },
  { href: "#prix", texte: "Prix" },
  { href: "#faq", texte: "FAQ" },
  { href: "#infos", texte: "Infos pratiques" },
];

// Sur ordinateur, l'en-tête reste visible en haut de l'écran pendant le défilement.
// Sur mobile, il défile avec la page pour laisser la place au contenu.
function EnTete() {
  return (
    <header className="border-sable bg-creme md:sticky md:top-0 md:z-10 md:border-b">
      <div className="conteneur flex items-center justify-between gap-6 py-3">
        {/* « #top » ramène tout en haut de la page. */}
        <a
          href="#top"
          aria-label={`${boutique.nom}, retour en haut de la page`}
          className="flex min-h-11 items-center gap-2 font-titre text-xl font-semibold text-texte no-underline"
        >
          <Couronne />
          {boutique.nom}
        </a>
        {/* Sur mobile, le menu est masqué : la page se parcourt en défilant. */}
        <nav aria-label="Sections de la page" className="hidden md:block">
          <ul className="flex gap-6 text-base">
            {liens.map((lien) => (
              <li key={lien.href}>
                <a
                  href={lien.href}
                  className="inline-flex min-h-11 items-center"
                >
                  {lien.texte}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Accueil() {
  return (
    <section className="conteneur grid items-center gap-8 pt-4 pb-12 md:grid-cols-2 md:gap-12 md:pt-8 md:pb-16">
      <div className="flex flex-col items-start gap-4">
        <span className="badge">Concours amateur · Gratuit</span>
        <h1>Le grand concours de la galette des rois</h1>
        <p className="text-texte-doux">
          Pâtissiers amateurs, à vos rouleaux ! Présentez votre plus belle
          galette à notre jury et tentez de remporter la fève d&apos;or.
        </p>
        <div className="grid w-full grid-cols-2 gap-4 text-base">
          <p>
            <strong>{concours.date}</strong>
            <br />
            <span className="text-texte-doux">{concours.horaires}</span>
          </p>
          <p>
            <strong>À la boutique</strong>
            <br />
            <span className="text-texte-doux">{boutique.adresse}</span>
          </p>
        </div>
        {/* Hauteur réservée : la page ne bouge pas quand le compteur arrive. */}
        <div className="flex min-h-[94px] w-full flex-col items-start gap-4">
          <Suspense fallback={<p>Chargement des places…</p>}>
            <BoutonEtPlaces />
          </Suspense>
        </div>
        <p className="texte-petit text-texte-doux">
          {concours.placesMax} places maximum. Clôture le {concours.cloture}, ou
          dès que c&apos;est complet.
        </p>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-carte">
        <Image
          src="/images/galette.jpg"
          alt="Galette des rois feuilletée et dorée, surmontée d'une couronne"
          fill
          preload
          sizes="(min-width: 1120px) 520px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-left"
        />
      </div>
    </section>
  );
}

async function BoutonEtPlaces() {
  const { statut, placesRestantes } = await lireEtatInscriptions();
  if (statut !== "ouvert") {
    return (
      <p>
        <strong>Inscriptions closes</strong>
        <br />
        {statut === "complet"
          ? `Les ${concours.placesMax} places sont prises.`
          : "La date limite est passée."}
      </p>
    );
  }
  return (
    <>
      <a href="#inscription" className="btn-principal w-full md:w-auto">
        Je m&apos;inscris
      </a>
      <PlacesRestantes places={placesRestantes} />
    </>
  );
}

function Deroule() {
  return (
    <section id="deroule" className="bg-pate py-12 md:py-16">
      <div className="conteneur flex flex-col gap-8">
        <h2>Déroulé de la journée</h2>
        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {deroule.map((etape) => (
            <li key={etape.heure} className="carte flex flex-col gap-2">
              <p className="font-titre text-[28px] font-semibold text-brun">
                {etape.heure}
              </p>
              <h3>{etape.titre}</h3>
              <p className="text-base text-texte-doux">{etape.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CriteresEtJury() {
  return (
    <section
      id="criteres"
      className="conteneur grid gap-12 py-12 md:grid-cols-2 md:py-16"
    >
      <div className="flex flex-col gap-6">
        <h2>Les critères</h2>
        <p className="text-base text-texte-doux">
          Chaque juré note 4 critères sur 10. Pour chaque critère, nous faisons
          la moyenne des trois jurés, puis nous additionnons : le total est sur
          40. En cas d&apos;égalité, le meilleur score en goût l&apos;emporte.
        </p>
        <ul className="grid grid-cols-2 gap-4 text-base">
          {criteres.map((critere) => (
            <li
              key={critere}
              className="rounded-carte border border-sable bg-farine p-4"
            >
              <strong>{critere}</strong>
              <br />
              <span className="text-texte-doux">sur 10</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-6">
        <h2>Le jury</h2>
        <ul className="flex flex-col gap-4 text-base">
          {jury.map((jure) => (
            <li key={jure.nom} className="carte">
              <strong>{jure.nom}</strong>
              <br />
              <span className="text-texte-doux">{jure.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Prix() {
  return (
    <section id="prix" className="bg-texte py-12 text-farine md:py-16">
      <div className="conteneur flex flex-col gap-8">
        <h2 className="text-farine">Les prix à gagner</h2>
        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {prix.map((lot, index) => (
            <li
              key={lot.rang}
              className={`flex flex-col gap-2 rounded-carte border-2 p-6 ${
                index === 0 ? "border-dore" : "border-texte-doux"
              }`}
            >
              <h3 className="flex items-center gap-2 text-farine">
                {index === 0 && <Couronne />}
                {lot.rang}
              </h3>
              <p className="text-base">{lot.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Inscription() {
  return (
    <section id="inscription" className="conteneur py-12 md:py-16">
      <div className="carte mx-auto flex max-w-[720px] flex-col gap-6">
        <Suspense
          fallback={
            <>
              <h2>Inscription</h2>
              <p>Chargement du formulaire…</p>
            </>
          }
        >
          <FormulaireOuClos />
        </Suspense>
      </div>
    </section>
  );
}

// Affiche le formulaire, ou un message si les inscriptions sont closes.
async function FormulaireOuClos() {
  const { statut, placesRestantes } = await lireEtatInscriptions();

  if (statut !== "ouvert") {
    return (
      <>
        <h2>Inscriptions closes</h2>
        <p>
          {statut === "complet"
            ? `Les ${concours.placesMax} places sont prises. Il n'y a pas de liste d'attente.`
            : `La date limite, le ${concours.cloture}, est passée.`}
        </p>
        <p className="text-base text-texte-doux">
          Merci à toutes et à tous ! Les résultats seront annoncés à la boutique
          le {concours.date.toLowerCase()} à 17 h.
        </p>
      </>
    );
  }

  return (
    <>
      <h2>Inscription</h2>
      <p className="text-base text-texte-doux">
        Gratuit · une galette par personne · tous les champs sont obligatoires.
      </p>
      <div className="bandeau-info text-base" role="note">
        <span aria-hidden="true" className="text-xl text-dore">
          ★
        </span>
        <p>
          <strong>Projet de formation : ce concours est fictif.</strong> Vos
          réponses sont réellement enregistrées : utilisez des informations
          inventées.
        </p>
      </div>
      <PlacesRestantes places={placesRestantes} />
      <FormulaireInscription />
    </>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-pate py-12 md:py-16">
      <div className="conteneur">
        <div className="mx-auto flex max-w-[720px] flex-col gap-4">
          <h2>Questions fréquentes</h2>
          {faq.map((item) => (
            <details key={item.question} className="rounded-carte bg-farine">
              <summary className="min-h-11 cursor-pointer rounded-carte px-4 py-3 font-semibold">
                {item.question}
              </summary>
              <p className="px-4 pb-4 text-base break-words text-texte-doux">
                {item.reponse}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfosPratiques() {
  return (
    <section
      id="infos"
      className="conteneur grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-16"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-carte">
        <Image
          src="/images/boulangerie.jpg"
          alt="Vitrine de pâtisserie en bois garnie de croissants et de viennoiseries"
          fill
          sizes="(min-width: 1120px) 520px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-6">
        <h2>Infos pratiques</h2>
        <dl className="flex flex-col gap-4 text-base">
          <div>
            <dt className="font-semibold">Quand ?</dt>
            <dd className="text-texte-doux">
              {concours.date}. Dépôt des galettes à 10 h, résultats à 17 h.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Où ?</dt>
            <dd className="text-texte-doux">
              {boutique.nom}, {boutique.adresse}
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Une question ?</dt>
            <dd className="break-words text-texte-doux">
              {boutique.email}
              <br />
              {boutique.telephone}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function PiedDePage() {
  return (
    <footer className="border-t border-sable">
      <div className="conteneur texte-petit flex flex-col gap-2 py-8 text-texte-doux">
        <p className="font-semibold text-texte">{boutique.nom}</p>
        <p>Projet de formation : boutique et coordonnées fictives.</p>
        <p>Images : Hellio42 (Pixabay, image générée par IA) et Minza Polat
          (Unsplash).</p>
      </div>
    </footer>
  );
}
