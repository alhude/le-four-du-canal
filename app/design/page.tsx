import type { Metadata } from "next";

// Page de test du design system (séance 2).
// Elle sert uniquement à vérifier les polices, les couleurs et les composants.
export const metadata: Metadata = {
  title: "Page de test du design — Le Four du Canal",
  robots: { index: false, follow: false },
};

const couleurs = [
  { nom: "Crème", classe: "bg-creme", hex: "#FBF6EC", usage: "Fond des pages" },
  { nom: "Blanc farine", classe: "bg-farine", hex: "#FFFFFF", usage: "Cartes et formulaires" },
  { nom: "Pâte", classe: "bg-pate", hex: "#F3E6CF", usage: "Sections alternées, FAQ" },
  { nom: "Doré fève", classe: "bg-dore", hex: "#C9962B", usage: "Décorations (pas de texte)" },
  { nom: "Brun feuilletage", classe: "bg-brun", hex: "#8A5A1F", usage: "Boutons et liens" },
  { nom: "Brun cuit", classe: "bg-brun-cuit", hex: "#6E4515", usage: "Survol et appui" },
  { nom: "Brun foncé", classe: "bg-texte", hex: "#3B2A1A", usage: "Titres et texte" },
  { nom: "Brun doux", classe: "bg-texte-doux", hex: "#6B5744", usage: "Aides, légendes, bordure des champs" },
  { nom: "Sable", classe: "bg-sable", hex: "#E2D3B8", usage: "Séparateurs" },
  { nom: "Vert sauge", classe: "bg-succes", hex: "#3F7A4A", usage: "Confirmation" },
  { nom: "Rouge cerise", classe: "bg-erreur", hex: "#B3261E", usage: "Erreurs" },
];

// Valeur d'exemple, fixe : ce n'est pas le vrai nombre d'inscrits.
const exempleInscrits = 18;
const placesMax = 30;

export default function PageDesign() {
  const placesRestantes = placesMax - exempleInscrits;
  const pourcentage = Math.round((exempleInscrits / placesMax) * 100);

  return (
    <main className="conteneur flex flex-col gap-12 py-12">
      {/* Bandeau d'honnêteté */}
      <div className="bandeau-info" role="note">
        <span aria-hidden="true" className="text-dore text-xl">
          ★
        </span>
        <p>
          <strong>Page de test du design.</strong> Elle sert uniquement à
          vérifier les couleurs, les polices et les composants. Aucun bouton ni
          champ de cette page n&apos;enregistre ou n&apos;envoie quoi que ce
          soit.
        </p>
      </div>

      {/* Typographie */}
      <section className="flex flex-col gap-4">
        <p className="texte-petit text-texte-doux">Typographie</p>
        <h1>Concours de galettes des rois</h1>
        <h2>Titre de section (H2)</h2>
        <h3>Sous-titre (H3)</h3>
        <p>
          Texte courant en Inter. Venez partager votre plus belle galette avec
          le jury du Four du Canal, le samedi 9 janvier à la boutique.{" "}
          <strong>Ce passage est en graisse 600.</strong>
        </p>
        <p className="texte-petit text-texte-doux">
          Petit texte (14 px) en brun doux, pour les aides et les légendes.
        </p>
        <p>
          Exemple de <a href="#couleurs">lien vers la palette de couleurs</a>.
        </p>
      </section>

      {/* Couleurs */}
      <section id="couleurs" className="flex flex-col gap-4">
        <h2>Couleurs</h2>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {couleurs.map((c) => (
            <li key={c.hex} className="carte flex flex-col gap-2 p-4">
              <span
                className={`${c.classe} block h-16 rounded-champ border border-sable`}
                aria-hidden="true"
              />
              <span className="font-semibold">{c.nom}</span>
              <span className="texte-petit text-texte-doux">
                {c.hex} · {c.usage}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Boutons */}
      <section className="flex flex-col gap-4">
        <h2>Boutons</h2>
        <p className="texte-petit text-texte-doux">
          Exemples visuels : ces boutons ne déclenchent aucune action.
        </p>
        <div className="flex flex-wrap gap-4">
          <button type="button" className="btn-principal">
            Je m&apos;inscris
          </button>
          <button type="button" className="btn-secondaire">
            Voir le règlement
          </button>
          <button type="button" className="btn-danger">
            Supprimer
          </button>
        </div>
      </section>

      {/* Formulaire */}
      <section className="flex flex-col gap-4">
        <h2>Champs de formulaire</h2>
        <div className="carte flex flex-col gap-6 md:max-w-xl">
          <div>
            <label htmlFor="exemple-prenom" className="libelle">
              Prénom
            </label>
            <input
              id="exemple-prenom"
              name="exemple-prenom"
              type="text"
              className="champ"
              autoComplete="off"
            />
            <p className="aide">Champ normal. Cliquez dedans : la bordure devient brune.</p>
          </div>

          <div>
            <label htmlFor="exemple-email" className="libelle">
              E-mail
            </label>
            <input
              id="exemple-email"
              name="exemple-email"
              type="email"
              defaultValue="camille@"
              className="champ"
              aria-invalid="true"
              aria-describedby="exemple-email-erreur"
              autoComplete="off"
            />
            <p id="exemple-email-erreur" className="message-erreur">
              Veuillez saisir un e-mail valide.
            </p>
          </div>

          <label className="case">
            <input type="checkbox" name="exemple-case" />
            <span>J&apos;accepte le règlement du concours (exemple)</span>
          </label>
        </div>
      </section>

      {/* Carte, badges et compteur */}
      <section className="flex flex-col gap-4">
        <h2>Carte, badges et compteur</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="carte flex flex-col gap-3">
            <h3>La Royale aux agrumes</h3>
            <p className="text-texte-doux">Camille Dupont · Garniture : autre</p>
            <div className="flex flex-wrap gap-2">
              <span className="badge">Mineur</span>
              <span className="badge">Déposée</span>
              <span className="badge">Notée</span>
            </div>
          </div>

          <div className="carte flex flex-col gap-3">
            <p className="font-semibold">
              {placesRestantes} places restantes sur {placesMax}
            </p>
            <div
              className="h-3 w-full overflow-hidden rounded-full bg-pate"
              role="progressbar"
              aria-label="Places déjà prises"
              aria-valuemin={0}
              aria-valuemax={placesMax}
              aria-valuenow={exempleInscrits}
            >
              <div
                className="h-full rounded-full bg-dore"
                style={{ width: `${pourcentage}%` }}
              />
            </div>
            <p className="texte-petit text-texte-doux">
              Valeur d&apos;exemple, ce n&apos;est pas le vrai nombre
              d&apos;inscrits.
            </p>
          </div>
        </div>
      </section>

      {/* Bandeau d'info */}
      <section className="flex flex-col gap-4">
        <h2>Bandeau d&apos;info</h2>
        <div className="bandeau-info" role="note">
          <span aria-hidden="true" className="text-dore text-xl">
            ✉
          </span>
          <p>
            Mode test : les e-mails sont envoyés uniquement à l&apos;adresse de
            la développeuse.
          </p>
        </div>
      </section>
    </main>
  );
}
