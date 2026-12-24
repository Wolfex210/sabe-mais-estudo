import { describe, expect, test } from "bun:test";
import { subjects as catalog } from "./catalog";
import { getSubject } from "./content";
import { curriculum } from "./curriculum";
import { guardCourse, guardSubject } from "./municipal-guard-content.server";
import { GUARD_SLUG } from "./municipal-guard";
import { canOpenSubject } from "./study-access.server";
import { limitsForPlan } from "./plan-rules";

describe("Matéria da Guarda Municipal", () => {
  test("é acrescentada ao fim sem trocar as posições de acesso existentes", () => {
    expect(catalog.at(-1)?.slug).toBe(GUARD_SLUG);
    expect(catalog.filter(s => s.slug === GUARD_SLUG)).toHaveLength(1);
    expect(catalog.slice(0, 8).map(s => s.slug)).toEqual(["matematica", "portugues", "historia", "geografia", "ciencias", "ingles", "fisica", "quimica"]);
    expect(getSubject(GUARD_SLUG)).toBe(guardSubject);
  });
  test("não fabrica séries escolares para o concurso", () => {
    expect(curriculum[GUARD_SLUG]).toBeUndefined();
    expect(curriculum["matematica"]?.["1º EF"]?.length).toBeGreaterThan(0);
  });
  test("teste encerrado não libera a nova matéria", () => {
    expect(canOpenSubject({ plan: null, limits: limitsForPlan(null) }, GUARD_SLUG)).toBe(false);
  });
  test("Básico preserva as 25 matérias sem desbloquear a nova por engano", () => {
    expect(canOpenSubject({ plan: "basico", limits: limitsForPlan("basico") }, GUARD_SLUG)).toBe(false);
    expect(canOpenSubject({ plan: "basico", limits: limitsForPlan("basico") }, "matematica")).toBe(true);
  });
  test("Médio preserva o limite de 60 matérias", () => {
    expect(canOpenSubject({ plan: "medio", limits: limitsForPlan("medio") }, GUARD_SLUG)).toBe(false);
  });
  test("Master libera a nova matéria", () => {
    expect(canOpenSubject({ plan: "master", limits: limitsForPlan("master") }, GUARD_SLUG)).toBe(true);
  });
  test("teste grátis ativo libera a nova matéria", () => {
    expect(canOpenSubject({ plan: "trial", limits: limitsForPlan("trial") }, GUARD_SLUG)).toBe(true);
  });
  test("50 questões autorais têm cinco alternativas, resposta válida e comentário", () => {
    expect(guardSubject.questions).toHaveLength(50);
    for (const q of guardSubject.questions) {
      expect(q.options).toHaveLength(5);
      expect(new Set(q.options).size).toBe(5);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(5);
      expect(q.explanation?.length).toBeGreaterThan(20);
    }
  });
  test("programa abrange as quatro áreas e normas expressas do Anexo II", () => {
    expect(guardCourse.syllabus.map(s => s.area)).toEqual(["Língua Portuguesa", "Conhecimentos Gerais", "Legislação", "Conhecimentos Específicos"]);
    const laws = guardCourse.syllabus.find(s => s.area === "Legislação")?.text ?? "";
    for (const law of ["3.029/2009", "104/2024", "8.069", "10.741", "13.146", "13.022"]) expect(laws).toContain(law);
    expect(guardCourse.lessons).toHaveLength(36);
    expect(new Set(guardCourse.lessons.map(l => l.id)).size).toBe(36);
    expect(guardCourse.lessons.every(l => l.paragraphs.length >= 2 && l.practice.answer.length > 15)).toBe(true);
  });
  test("pesos do edital somam 50 questões e 10 pontos", () => {
    expect(guardCourse.exam.map(e => e.count)).toEqual([10, 5, 10, 25]);
    expect(guardCourse.exam.map(e => e.weight)).toEqual([0.1, 0.15, 0.2, 0.25]);
    expect(guardCourse.exam.reduce((sum, e) => sum + e.count * e.weight, 0)).toBe(10);
  });
  test("edital integral mantém 48 páginas e Anexo II na página 44", () => {
    expect(guardCourse.noticePages).toHaveLength(48);
    expect(guardCourse.noticePages.map(p => p.page)).toEqual(Array.from({ length: 48 }, (_, i) => i + 1));
    expect(guardCourse.noticePages.find(p => p.page === 44)?.text).toContain("CONTEÚDO PROGRAMÁTICO");
    expect(guardCourse.dates.find(d => d.event === "Prova objetiva")?.date).toContain("28/02/2027");
  });
});