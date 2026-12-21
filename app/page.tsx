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
        <Criteres />
        <Jury />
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
          className="flex min-h-11 items-center gap-2 text-lg font-semibold text-texte no-underline"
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
                  className="inline-flex min-h-11 items-center text-texte no-underline hover:underline"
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

// Grand bloc d'accueil sombre : la photo est fondue dans le fond par un dégradé
// (au-dessus du texte sur mobile, à droite sur ordinateur).
function Accueil() {
  return (
    <section className="conteneur pt-2 md:pt-4">
      <div className="fond-sombre grid overflow-hidden rounded-[22px] md:min-h-[440px] md:grid-cols-[1.1fr_1fr] md:rounded-accueil">
        <div className="relative h-60 md:order-last md:h-auto">
          <Image
            src="/images/galette.jpg"
            alt="Galette des rois feuilletée et dorée, surmontée d'une couronne"
            fill
            preload
            sizes="(min-width: 1120px) 540px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-left"
          />
          {/* Dégradé décoratif : il fond la photo dans le brun nuit. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-nuit to-transparent md:inset-y-0 md:right-auto md:left-0 md:h-auto md:w-1/2 md:bg-linear-to-r"
          />
        </div>
        <div className="relative flex flex-col items-start gap-4 px-6 pt-2 pb-8 md:justify-center md:px-12 md:py-8">
          <p className="sur-titre">Concours amateur · Gratuit</p>
          <h1 className="titre-accueil">
            Le grand concours de la galette des rois
          </h1>
          <p>
            Pâtissiers amateurs, à vos rouleaux ! Présentez votre plus belle
            galette à notre jury et tentez de remporter la fève d&apos;or.
          </p>
          <dl className="flex flex-wrap gap-x-8 gap-y-3 text-base">
            <div>
              <dt className="texte-petit font-semibold tracking-widest text-dore uppercase">
                Quand
              </dt>
              <dd>
                {concours.date}, {concours.horaires}
              </dd>
            </div>
            <div>
              <dt className="texte-petit font-semibold tracking-widest text-dore uppercase">
                Où
              </dt>
              <dd>À la boutique, {boutique.adresse}</dd>
            </div>
          </dl>
          {/* Hauteur réservée : la page ne bouge pas quand le compteur arrive. */}
          <div className="flex min-h-[94px] w-full flex-col items-start gap-4 md:min-h-[52px] md:flex-row md:flex-wrap md:items-center md:gap-x-6">
            <Suspense fallback={<p>Chargement des places…</p>}>
              <BoutonEtPlaces />
            </Suspense>
          </div>
          <p className="texte-petit">
            {concours.placesMax} places maximum. Clôture le {concours.cloture},
            ou dès que c&apos;est complet.
          </p>
        </div>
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
      <a
        href="#inscription"
        className="btn-clair w-full shrink-0 whitespace-nowrap md:w-auto"
      >
        Je m&apos;inscris <span aria-hidden="true">→</span>
      </a>
      {/* Le compteur passe sous le bouton s'il manque de place à côté. */}
      <div className="w-full md:w-auto md:min-w-[200px] md:flex-1">
        <PlacesRestantes places={placesRestantes} surFondSombre />
      </div>
    </>
  );
}

// En-tête de section : sur-titre précédé d'un trait, puis titre.
function TitreSection({
  surTitre,
  titre,
}: {
  surTitre: string;
  titre: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="sur-titre">{surTitre}</p>
      <h2 className="titre-section">{titre}</h2>
    </div>
  );
}

function Deroule() {
  return (
    <section id="deroule" className="section md:pt-16">
      <div className="conteneur flex flex-col gap-8 md:gap-10">
        <TitreSection surTitre="Le jour J" titre="Déroulé de la journée" />
        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {deroule.map((etape) => (
            <li key={etape.heure} className="carte flex flex-col gap-2 md:p-8">
              <p className="font-titre text-[44px] leading-none text-brun">
                {etape.heure}
              </p>
              <h3 className="mt-2">{etape.titre}</h3>
              <p className="text-base text-texte-doux">{etape.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Criteres() {
  return (
    <section id="criteres" className="section fond-sombre">
      <div className="conteneur flex flex-col gap-8 md:gap-10">
        <TitreSection surTitre="Notation sur 40" titre="Les critères" />
        <p className="max-w-[720px] text-base">
          Chaque juré note 4 critères sur 10. Pour chaque critère, nous faisons
          la moyenne des trois jurés, puis nous additionnons : le total est sur
          40. En cas d&apos;égalité, le meilleur score en goût l&apos;emporte.
        </p>
        {/* Les cases sont séparées par un fin trait : l'espace de 1 px laisse voir le fond. */}
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-carte bg-[#3a2e25] md:grid-cols-4">
          {criteres.map((critere) => (
            <li
              key={critere}
              className="flex flex-col gap-1 bg-nuit-clair p-5 md:p-6"
            >
              <span className="font-titre text-[40px] leading-none text-dore">
                <span className="sr-only">Noté </span>/10
              </span>
              <span className="text-base text-creme-clair">{critere}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Jury() {
  return (
    <section id="jury" className="section">
      <div className="conteneur flex flex-col gap-8 md:gap-10">
        <TitreSection surTitre="Trois jurés" titre="Le jury" />
        <ul className="grid gap-4 text-base md:grid-cols-3 md:gap-6">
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
    <section id="prix" className="section fond-sombre">
      <div className="conteneur flex flex-col gap-8 md:gap-10">
        <TitreSection surTitre="Le podium" titre="Les prix à gagner" />
        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {prix.map((lot, index) => (
            <li
              key={lot.rang}
              className={`flex flex-col gap-2 rounded-carte border-2 bg-nuit-clair p-6 ${
                index === 0 ? "border-dore" : "border-nuit-clair"
              }`}
            >
              <h3 className="flex items-center gap-2">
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
    <section id="inscription" className="conteneur section">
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
      <div className="flex flex-col gap-4">
        <p className="sur-titre">{concours.placesMax} places</p>
        <h2>Inscription</h2>
      </div>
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
    <section id="faq" className="section bg-pate">
      <div className="conteneur">
        <div className="mx-auto flex max-w-[720px] flex-col gap-4">
          <div className="mb-4">
            <TitreSection
              surTitre="Bon à savoir"
              titre="Questions fréquentes"
            />
          </div>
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
      className="conteneur section grid items-center gap-8 md:grid-cols-2 md:gap-12"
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
        <TitreSection surTitre="Venir à la boutique" titre="Infos pratiques" />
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
    <footer className="fond-sombre">
      <div className="conteneur texte-petit flex flex-col gap-2 py-8">
        <p className="font-semibold text-white">{boutique.nom}</p>
        <p>Projet de formation : boutique et coordonnées fictives.</p>
        <p>
          Images : Hellio42 (Pixabay, image générée par IA) et Minza Polat
          (Unsplash).
        </p>
      </div>
    </footer>
  );
}
