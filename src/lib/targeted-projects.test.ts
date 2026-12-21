import { describe, expect, it } from "vitest";
import { ordneProjekte } from "./targeted-projects";

const p = (name: string) => ({ name, description: name, url: "/#" + name });

describe("targeted-projects", () => {
  it("setzt Salati an erste Stelle und MenuCloud ans Ende", () => {
    const out = ordneProjekte([
      p("MenuCloud Berlin"),
      p("Salati"),
      p("WohnungsJäger"),
    ]);
    expect(out.map((x) => x.name)).toEqual([
      "Salati",
      "WohnungsJäger",
      "MenuCloud Berlin",
    ]);
    expect(out[2].abgeschlossen).toBe(true);
    expect(out[0].abgeschlossen).toBeUndefined();
  });

  it("ergänzt Salati, wenn es fehlt, und begrenzt auf drei Karten", () => {
    const out = ordneProjekte([
      p("NOURI"),
      p("WohnungsJäger"),
      p("MenuCloud Berlin"),
    ]);
    expect(out.map((x) => x.name)).toEqual([
      "Salati",
      "NOURI",
      "WohnungsJäger",
    ]);
  });

  it("entfernt Doppelte", () => {
    expect(ordneProjekte([p("Salati"), p("Salati")])).toHaveLength(1);
  });
});
