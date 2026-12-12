import { describe, expect, it } from "vitest";
import { buildOfflineDocument } from "./offline-export";

describe("material offline", () => {
  it("inclui conteúdo, exercícios, gabaritos e fontes sem scripts ou imagens remotas", () => {
    const html = buildOfflineDocument({ title: "Trilha", subject: "Matemática", sections: [{ title: "Porcentagem", paragraphs: ["25% é 25/100."], exercises: [{ prompt: "Quanto é 25% de 80?", answer: "20, pois 80 × 0,25 = 20." }] }], sources: [{ label: "BNCC", url: "https://basenacionalcomum.mec.gov.br/" }] });
    expect(html).toContain("Quanto é 25% de 80?");
    expect(html).toContain("20, pois 80 × 0,25 = 20.");
    expect(html).toContain("https://basenacionalcomum.mec.gov.br/");
    expect(html).not.toContain("<script");
    expect(html).not.toContain("<img");
  });
  it("escapa marcações para não transformar conteúdo em código", () => {
    const html = buildOfflineDocument({ title: "<script>alert(1)</script>", subject: "Teste", sections: [] });
    expect(html).not.toContain("<script>alert(1)</script>");
    expect(html).toContain("&lt;script&gt;");
  });
});
