import { describe, expect, it } from "vitest";
import { validateContentReport } from "./content-report";

const valid = { subjectSlug: "matematica", contentId: "porcentagem", category: "conceito" as const, message: "Há um erro neste exemplo.", pagePath: "/materias/matematica" };

describe("aviso de erro no conteúdo", () => {
  it("aceita e normaliza um aviso completo", () => {
    expect(validateContentReport({ ...valid, message: `  ${valid.message}  ` }).message).toBe(valid.message);
  });
  it("recusa mensagens muito curtas", () => {
    expect(() => validateContentReport({ ...valid, message: "erro" })).toThrow("entre 10 e 1500");
  });
  it("recusa endereço externo ou de outra área", () => {
    expect(() => validateContentReport({ ...valid, pagePath: "https://externo.example" })).toThrow("Página inválida");
    expect(() => validateContentReport({ ...valid, pagePath: "/perfil" })).toThrow("Página inválida");
  });
});
