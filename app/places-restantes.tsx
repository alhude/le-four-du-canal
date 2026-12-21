import { concours } from "@/lib/concours";

// Compteur de places : texte et barre dorée, qui se remplit avec les inscrits.
// « surFondSombre » : fond de la barre adapté au brun nuit.
export function PlacesRestantes({
  places,
  surFondSombre = false,
}: {
  places: number | null;
  surFondSombre?: boolean;
}) {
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
        className={`h-2 overflow-hidden rounded-full ${
          surFondSombre ? "bg-white/15" : "bg-sable"
        }`}
      >
        <div
          className="h-full rounded-full bg-dore"
          style={{ width: `${pourcentage}%` }}
        />
      </div>
    </div>
  );
}
