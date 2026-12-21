/** Tipos públicos, sem aulas nem questões. O conteúdo é entregue apenas pelo servidor autorizado. */
export const GUARD_SLUG = "guarda-municipal-balneario-camboriu";
export type GuardArea = "Língua Portuguesa" | "Conhecimentos Gerais" | "Legislação" | "Conhecimentos Específicos";
export type GuardLesson = {
  id: string; area: GuardArea; title: string; topics: string[]; paragraphs: string[];
  example: string; practice: { prompt: string; answer: string }; source: { label: string; url: string };
};
export type GuardCourse = {
  updatedAt: string; edition: string; officialUrl: string; noticeUrl: string;
  syllabus: { area: GuardArea; text: string }[]; lessons: GuardLesson[];
  dates: { event: string; date: string }[]; stages: { title: string; paragraphs: string[] }[];
  laws: { label: string; url: string; guidance: string }[];
  requirements: string[]; exam: { area: GuardArea; count: number; weight: number }[];
  noticePages: { page: number; text: string }[];
  localStatuteText: string;
};
