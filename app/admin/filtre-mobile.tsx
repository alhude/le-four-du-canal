"use client";

import Form from "next/form";

type Option = { valeur: string; nom: string; nombre: number };

// Filtre de la liste sur téléphone (US15) : une liste déroulante.
// Avec JavaScript, la liste se met à jour dès qu'un choix est fait.
// Sans JavaScript, le bouton « Afficher » envoie le choix.
export function FiltreMobile({
  options,
  actuel,
}: {
  options: Option[];
  actuel: string;
}) {
  return (
    <Form action="/admin" className="flex flex-col gap-1 md:hidden">
      <label htmlFor="filtre-notes" className="libelle">
        Afficher
      </label>
      <div className="flex gap-2">
        <select
          // « key » : le champ reprend la bonne valeur après chaque changement.
          key={actuel}
          id="filtre-notes"
          name="notes"
          defaultValue={actuel}
          onChange={(e) => e.currentTarget.form?.requestSubmit()}
          className="champ"
        >
          {options.map((o) => (
            <option key={o.valeur} value={o.valeur}>
              {o.nom} ({o.nombre})
            </option>
          ))}
        </select>
        <noscript>
          <button type="submit" className="btn-principal min-h-12 px-4">
            Afficher
          </button>
        </noscript>
      </div>
    </Form>
  );
}
