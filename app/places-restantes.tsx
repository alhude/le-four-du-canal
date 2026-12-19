import { concours } from "@/lib/concours";

// Compteur de places : texte et barre dorée, qui se remplit avec les inscrits.
export function PlacesRestantes({ places }: { places: number | null }) {
  if (places === null) {
    return (
      <p className="texte-petit">
        Le nombre de places restantes est momentanément indisponible.
      </p>
    );
  }
  const pourcentage = Math.round(
    ((concours.placesMax - places) / concours.placesMax) * 100,
  );
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-2">
      <p className="texte-petit">
        <strong>
          {places} {places > 1 ? "places restantes" : "place restante"}
        </strong>{" "}
        sur {concours.placesMax}
      </p>
      {/* La barre répète le texte : elle est ignorée par les lecteurs d'écran. */}
      <div
        aria-hidden="true"
        className="h-2 overflow-hidden rounded-full bg-sable"
      >
        <div
          className="h-full rounded-full bg-dore"
          style={{ width: `${pourcentage}%` }}
        />
      </div>
    </div>
  );
}
