// Champ de formulaire du design system : libellé, saisie et message d'erreur.

// Relie un champ à son message d'erreur, pour les lecteurs d'écran.
export function lienErreur(nom: string, erreur?: string) {
  return erreur
    ? { "aria-invalid": true, "aria-describedby": `${nom}-erreur` }
    : {};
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
}: {
  nom: string;
  libelle: string;
  valeur: string;
  erreur?: string;
  type?: string;
  autoComplete: string;
}) {
  return (
    <div>
      <label htmlFor={nom} className="libelle">
        {libelle}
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
