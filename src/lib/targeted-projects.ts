import type { TargetedCompany } from "@/lib/targeted-companies";

type MatchedProject = TargetedCompany["matched_projects"][number];

/** Aktuelles Hauptprojekt: steht auf jeder /for-Seite an erster Stelle. */
const HAUPTPROJEKT = "Salati";

/** Beendete Eigenprojekte: nach hinten sortiert, ohne Live-Verweis beschriftet. */
const ABGESCHLOSSEN: ReadonlySet<string> = new Set(["MenuCloud Berlin"]);

type SortiertesProjekt = MatchedProject & { abgeschlossen?: boolean };

const SALATI_STANDARD: MatchedProject = {
  name: HAUPTPROJEKT,
  description:
    "Mobile App im Live-Betrieb mit verlässlicher Auslieferung und Plattform-Integration.",
  url: "https://domenicmoran.de/#case-salati",
  tags: ["React Native", "Mobile", "Operations"],
};

/**
 * Bringt die Projektkarten einer /for-Seite in die gültige Reihenfolge, egal
 * was in der Datenbank steht: Salati zuerst (fehlt es, kommt es dazu),
 * abgeschlossene Projekte zuletzt und als solche markiert, höchstens drei
 * Karten. Die Reihenfolge der übrigen bleibt wie im CRM.
 */
export function ordneProjekte(
  projects: readonly MatchedProject[],
): SortiertesProjekt[] {
  const einzigartig = [...new Map(projects.map((p) => [p.name, p])).values()];
  const haupt = einzigartig.find((p) => p.name === HAUPTPROJEKT);
  const uebrige = einzigartig.filter((p) => p.name !== HAUPTPROJEKT);
  const aktiv = uebrige.filter((p) => !ABGESCHLOSSEN.has(p.name));
  const beendet = uebrige
    .filter((p) => ABGESCHLOSSEN.has(p.name))
    .map((p): SortiertesProjekt => ({ ...p, abgeschlossen: true }));
  return [haupt ?? SALATI_STANDARD, ...aktiv, ...beendet].slice(0, 3);
}
