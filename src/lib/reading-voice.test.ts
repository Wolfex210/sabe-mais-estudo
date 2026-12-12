import { describe, expect, it } from "vitest";
import { isPortugueseFemaleVoice, selectReadingVoice, splitReadingText } from "./reading-voice";

describe("voz suave das matérias", () => {
  it("prefere uma voz feminina brasileira natural à primeira voz masculina", () => {
    const male = { name: "Microsoft Daniel", lang: "pt-BR" };
    const female = { name: "Microsoft Maria", lang: "pt-BR" };
    const natural = { name: "Microsoft Francisca Online (Natural)", lang: "pt-BR" };
    expect(selectReadingVoice([male, female, natural])).toBe(natural);
  });
  it("prefere uma voz feminina portuguesa a uma masculina brasileira", () => {
    const female = { name: "Joana", lang: "pt-PT" };
    expect(selectReadingVoice([{ name: "Daniel", lang: "pt-BR" }, female])).toBe(female);
  });
  it("não trata uma voz estrangeira feminina como voz portuguesa", () => {
    expect(selectReadingVoice([{ name: "Helena", lang: "es-ES" }])).toBeUndefined();
    expect(isPortugueseFemaleVoice({ name: "Daniel", lang: "pt-BR" })).toBe(false);
  });
  it("mantém uma voz portuguesa disponível como alternativa", () => {
    const fallback = { name: "Google português do Brasil", lang: "pt-BR" };
    expect(selectReadingVoice([fallback])).toBe(fallback);
    expect(selectReadingVoice([])).toBeUndefined();
  });
  it("respeita as frases e conserva todo o texto de uma leitura longa", () => {
    expect(splitReadingText("Olá! Vamos estudar. Tudo bem?")).toEqual(["Olá!", "Vamos estudar.", "Tudo bem?"]);
    expect(splitReadingText("Calcule 3.5 × 2. Confira em exemplo.com.").join(" ")).toBe("Calcule 3.5 × 2. Confira em exemplo.com.");
    const text = Array.from({ length: 200 }, () => "Aprender").join(" ") + ".";
    const chunks = splitReadingText(text);
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks.every((chunk) => chunk.length <= 280)).toBe(true);
    expect(chunks.join(" ")).toBe(text);
    expect(splitReadingText("  ")).toEqual([]);
  });
});