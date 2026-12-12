import { describe, expect, it } from "vitest";
import {
  getLearningUnit,
  getLearningUnits,
  type LearningUnit,
} from "./learning-content";

const subjects = [
  "portugues",
  "matematica",
  "ciencias",
  "biologia",
  "historia",
  "geografia",
  "ingles",
  "fisica",
  "quimica",
] as const;

const difficulties = [
  "inicial",
  "aplicação",
  "análise",
  "desafio",
] as const;

const allUnits = subjects.flatMap((slug) => [...getLearningUnits(slug)]);

function expectNonEmpty(value: unknown): void {
  expect(typeof value).toBe("string");
  expect((value as string).trim().length).toBeGreaterThan(0);
}

describe("trilha inicial de aprendizagem", () => {
  it("contempla as nove matérias e exatamente 18 unidades", () => {
    expect(subjects).toHaveLength(9);
    expect(allUnits).toHaveLength(18);

    expect(
      [...new Set(allUnits.map((item) => item.subjectSlug))].sort(),
    ).toEqual([...subjects].sort());
  });

  it.each(subjects)("%s possui duas unidades próprias", (slug) => {
    const subjectUnits = getLearningUnits(slug);

    expect(subjectUnits).toHaveLength(2);

    for (const item of subjectUnits) {
      expect(item.subjectSlug).toBe(slug);
    }
  });

  it("possui IDs únicos, explícitos e adequados para URLs", () => {
    const ids = allUnits.map((item) => item.id);

    expect(new Set(ids).size).toBe(18);

    for (const item of allUnits) {
      expect(item.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)+$/);
      expect(item.id.startsWith(`${item.subjectSlug}-`)).toBe(true);
    }
  });

  it("mantém os identificadores editoriais estáveis", () => {
    expect(allUnits.map((item) => item.id)).toEqual([
      "portugues-leitura-inferencias",
      "portugues-argumentacao-coesao",
      "matematica-fracoes-proporcoes",
      "matematica-equacoes-modelagem",
      "ciencias-investigacao-evidencias",
      "ciencias-agua-saneamento",
      "biologia-celulas-membranas",
      "biologia-ecologia-energia",
      "historia-fontes-temporalidades",
      "historia-colonizacao-resistencias",
      "geografia-cartografia-escalas",
      "geografia-clima-urbanizacao",
      "ingles-present-simple-routines",
      "ingles-past-simple-narratives",
      "fisica-movimento-velocidade",
      "fisica-forcas-newton",
      "quimica-materia-particulas",
      "quimica-reacoes-conservacao",
    ]);
  });

  describe.each(allUnits)("$id", (item: LearningUnit) => {
    it("preenche os campos de identificação e orientação", () => {
      for (const field of [
        item.id,
        item.subjectSlug,
        item.title,
        item.stage,
        item.nextStep,
      ]) {
        expectNonEmpty(field);
      }

      expect(subjects).toContain(item.subjectSlug);
      expect(item.nextStep.length).toBeGreaterThan(60);
      expect(item.updatedAt).toBe("2026-12-12");
    });

    it("estima entre 15 e 40 minutos", () => {
      expect(Number.isInteger(item.estimatedMinutes)).toBe(true);
      expect(item.estimatedMinutes).toBeGreaterThanOrEqual(15);
      expect(item.estimatedMinutes).toBeLessThanOrEqual(40);
    });

    it("traz três objetivos e pelo menos dois pré-requisitos", () => {
      expect(item.objectives).toHaveLength(3);
      expect(item.prerequisites.length).toBeGreaterThanOrEqual(2);

      item.objectives.forEach(expectNonEmpty);
      item.prerequisites.forEach(expectNonEmpty);

      expect(new Set(item.objectives).size).toBe(3);
      expect(new Set(item.prerequisites).size).toBe(
        item.prerequisites.length,
      );
    });

    it("possui explicação substancial com ao menos três parágrafos", () => {
      expectNonEmpty(item.explanation);
      expect(item.explanation.trim().length).toBeGreaterThanOrEqual(900);

      const paragraphs = item.explanation
        .trim()
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);

      expect(paragraphs.length).toBeGreaterThanOrEqual(3);

      for (const paragraph of paragraphs) {
        expect(paragraph.length).toBeGreaterThanOrEqual(180);
      }

      expect(new Set(paragraphs).size).toBe(paragraphs.length);
    });

    it("oferece exemplo resolvido em passos numerados", () => {
      expectNonEmpty(item.workedExample.prompt);
      expectNonEmpty(item.workedExample.solution);

      expect(item.workedExample.solution.length).toBeGreaterThan(250);
      expect(item.workedExample.solution).toMatch(/1\.\s/);
      expect(item.workedExample.solution).toMatch(/2\.\s/);
      expect(item.workedExample.solution).toMatch(/3\.\s/);
    });

    it("traz quatro práticas distintas em dificuldade progressiva", () => {
      expect(item.practices).toHaveLength(4);

      expect(item.practices.map((practice) => practice.difficulty)).toEqual(
        [...difficulties],
      );

      expect(
        new Set(item.practices.map((practice) => practice.prompt)).size,
      ).toBe(4);

      for (const practice of item.practices) {
        expectNonEmpty(practice.prompt);
        expectNonEmpty(practice.commentedAnswer);
        expect(practice.commentedAnswer.length).toBeGreaterThan(60);
        expect(practice.commentedAnswer).not.toBe(practice.prompt);
      }
    });

    it("inclui duas referências identificadas com URLs HTTPS válidas", () => {
      expect(item.sources).toHaveLength(2);

      expect(new Set(item.sources.map((source) => source.url)).size).toBe(
        2,
      );

      for (const source of item.sources) {
        expectNonEmpty(source.label);
        expectNonEmpty(source.url);

        const parsed = new URL(source.url);

        expect(parsed.protocol).toBe("https:");
        expect(parsed.hostname).toContain(".");
        expect(parsed.username).toBe("");
        expect(parsed.password).toBe("");
        expect(parsed.hostname).not.toMatch(
          /(^|\.)(example|localhost|invalid)(\.|$)/,
        );
      }
    });

    it("pode ser recuperada apenas por seu slug e ID", () => {
      expect(getLearningUnit(item.subjectSlug, item.id)).toEqual(item);

      const otherSlug = subjects.find(
        (slug) => slug !== item.subjectSlug,
      );

      expect(otherSlug).toBeDefined();
      expect(getLearningUnit(otherSlug!, item.id)).toBeUndefined();
    });
  });

  it("não repete explicações, exemplos ou enunciados entre unidades", () => {
    expect(new Set(allUnits.map((item) => item.explanation)).size).toBe(
      18,
    );

    expect(
      new Set(allUnits.map((item) => item.workedExample.prompt)).size,
    ).toBe(18);

    const prompts = allUnits.flatMap((item) =>
      item.practices.map((practice) => practice.prompt),
    );

    expect(prompts).toHaveLength(72);
    expect(new Set(prompts).size).toBe(72);
  });

  it("retorna resultados vazios para slugs e IDs desconhecidos", () => {
    expect(getLearningUnits("materia-inexistente")).toEqual([]);
    expect(getLearningUnits("")).toEqual([]);
    expect(
      getLearningUnit("materia-inexistente", allUnits[0]!.id),
    ).toBeUndefined();
    expect(
      getLearningUnit("portugues", "unidade-inexistente"),
    ).toBeUndefined();
    expect(getLearningUnit("", "")).toBeUndefined();
  });

  it("não normaliza silenciosamente slugs ou IDs incorretos", () => {
    const first = getLearningUnits("portugues")[0]!;

    expect(getLearningUnits("Portugues")).toEqual([]);
    expect(getLearningUnits(" portugues ")).toEqual([]);
    expect(
      getLearningUnit("portugues", first.id.toUpperCase()),
    ).toBeUndefined();
  });

  it("retornar a lista não expõe o array interno do catálogo", () => {
    const firstResult = getLearningUnits("portugues");
    const secondResult = getLearningUnits("portugues");

    expect(firstResult).not.toBe(secondResult);
    expect(firstResult).toEqual(secondResult);

    // Modifica apenas uma cópia local para testar a independência da consulta.
    const localCopy = [...firstResult];
    localCopy.pop();

    expect(localCopy).toHaveLength(1);
    expect(getLearningUnits("portugues")).toHaveLength(2);
  });
});
