export const CONTENT_REPORT_CATEGORIES = ["conceito", "exercicio", "gabarito", "fonte", "outro"] as const;
export type ContentReportCategory = typeof CONTENT_REPORT_CATEGORIES[number];

export type ContentReportInput = {
  subjectSlug: string;
  contentId: string;
  category: ContentReportCategory;
  message: string;
  pagePath: string;
};

export function validateContentReport(input: ContentReportInput): ContentReportInput {
  const subjectSlug = input.subjectSlug.trim();
  const contentId = input.contentId.trim();
  const message = input.message.trim();
  const pagePath = input.pagePath.trim();
  if (!/^[a-z0-9-]{1,100}$/.test(subjectSlug)) throw new Error("Matéria inválida.");
  if (!contentId || contentId.length > 160) throw new Error("Conteúdo inválido.");
  if (!CONTENT_REPORT_CATEGORIES.includes(input.category)) throw new Error("Tipo de aviso inválido.");
  if (message.length < 10 || message.length > 1500) throw new Error("Descreva o problema usando entre 10 e 1500 caracteres.");
  if (!/^\/materias\/[a-z0-9-]{1,100}$/.test(pagePath)) throw new Error("Página inválida.");
  return { subjectSlug, contentId, category: input.category, message, pagePath };
}
