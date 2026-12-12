import { describe, expect, it } from "vitest";
import { defaultAccessibilityPreferences, parseAccessibilityPreferences } from "./accessibility-preferences";

describe("preferências de acessibilidade", () => {
  it("usa valores seguros quando não há preferência ou o conteúdo é inválido", () => {
    expect(parseAccessibilityPreferences(null)).toEqual(defaultAccessibilityPreferences);
    expect(parseAccessibilityPreferences("inválido")).toEqual(defaultAccessibilityPreferences);
  });

  it("aceita apenas tamanhos previstos e valores booleanos", () => {
    expect(parseAccessibilityPreferences(JSON.stringify({ textScale: 130, highContrast: true, reduceMotion: true }))).toEqual({ textScale: 130, highContrast: true, reduceMotion: true });
    expect(parseAccessibilityPreferences(JSON.stringify({ textScale: 500, highContrast: "sim", reduceMotion: 1 }))).toEqual(defaultAccessibilityPreferences);
  });
});
