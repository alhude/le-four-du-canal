// Champ de formulaire du design system : libellé, saisie et message d'erreur.

// Relie un champ à son message d'erreur, pour les lecteurs d'écran.
export function lienErreur(nom: string, erreur?: string) {
  return erreur
    ? { "aria-invalid": true, "aria-describedby": `${nom}-erreur` }
    : {};
}

// Astérisque des champs obligatoires. Masqué pour les lecteurs d'écran,
// qui annoncent déjà « obligatoire » grâce à l'attribut required.
export function Obligatoire() {
  return <span aria-hidden="true"> *</span>;
}

export function MessageErreur({ nom, erreur }: { nom: string; erreur?: string }) {
  if (!erreur) return null;
  return (
    <p id={`${nom}-erreur`} className="message-erreur">
      {erreur}
    </p>
  );
}

export function Champ({
  nom,
  libelle,
  valeur,
  erreur,
  type = "text",
  autoComplete,
  asterisque = true,
}: {
  nom: string;
  libelle: string;
  valeur: string;
  erreur?: string;
  type?: string;
  autoComplete: string;
  // false : pas de * (page de connexion, où il n'y a pas de phrase d'explication).
  asterisque?: boolean;
}) {
  return (
    <div>
      <label htmlFor={nom} className="libelle">
        {libelle}
        {asterisque && <Obligatoire />}
      </label>
      <input
        id={nom}
        name={nom}
        type={type}
        required
        defaultValue={valeur}
        autoComplete={autoComplete}
        className="champ"
        {...lienErreur(nom, erreur)}
      />
      <MessageErreur nom={nom} erreur={erreur} />
    </div>
  );
}
