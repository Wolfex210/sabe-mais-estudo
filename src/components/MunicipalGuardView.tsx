import { getRouteApi, Link } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, CalendarDays, ShieldCheck } from "lucide-react";
import { SiteLayout, PageHeader, Card } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { ReadAloudButton } from "@/components/ReadAloudButton";
import { ContentReportDialog } from "@/components/ContentReportDialog";
import type { Subject } from "@/lib/content";
import type { GuardCourse } from "@/lib/municipal-guard";

const route = getRouteApi("/materias/$slug");
const sections = [
  { id: "inicio", label: "Visão geral e etapas" },
  { id: "aulas", label: "Aulas" },
  { id: "programa", label: "Programa do edital" },
  { id: "leis", label: "Leis e referências" },
  { id: "exercicios", label: "Exercícios" },
  { id: "edital", label: "Edital integral" },
] as const;

export function MunicipalGuardView({ course, subject }: { course: GuardCourse; subject: Subject }) {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const target = search.result ?? "";
  const summaryIndex = target.startsWith("summary-") ? Number(target.slice(8)) : -1;
  const exerciseIndex = target.startsWith("exercise-") ? Number(target.slice(9)) : -1;
  const quizIndex = target.startsWith("quiz-") ? Number(target.slice(5)) : -1;
  const requestedLesson = course.lessons[summaryIndex];
  const section = requestedLesson ? "aulas" : exerciseIndex >= 0 || quizIndex >= 0 ? "exercicios" : sections.some(s => s.id === search.section) ? search.section : "inicio";
  const [lessonQuery, setLessonQuery] = useState("");
  const [area, setArea] = useState("");
  const [localLesson, setLocalLesson] = useState(course.lessons[0]?.id ?? "");
  const selected = requestedLesson ?? course.lessons.find(l => l.id === localLesson) ?? course.lessons[0];
  const [noticePage, setNoticePage] = useState(1);
  const page = course.noticePages.find(p => p.page === noticePage) ?? course.noticePages[0];
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const lessons = course.lessons.filter(l => (!area || l.area === area) && normalize(`${l.title} ${l.topics.join(" ")}`).includes(normalize(lessonQuery)));

  function openSection(id: string) {
    void navigate({ search: prev => { const { result: _result, ...rest } = prev; return { ...rest, section: id }; } });
  }
  function openLesson(id: string) {
    setLocalLesson(id);
    void navigate({ search: prev => { const { result: _result, ...rest } = prev; return { ...rest, section: "aulas" }; } });
  }

  return <SiteLayout>
    <PageHeader title="🛡️ Guarda Municipal de Balneário Camboriú" subtitle="Preparação para o concurso · Edital 001/2026 · FURB" />
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
        <p className="flex items-center gap-2 text-sm font-bold text-primary"><ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />Nova matéria de concurso</p>
        <p className="mt-2 text-sm leading-6 text-foreground">Programa integral do Anexo II, {course.lessons.length} aulas de apoio, {subject.questions.length} questões autorais comentadas, legislação de referência e orientação das cinco etapas.</p>
        <p className="mt-2 text-xs leading-6 text-muted-foreground">Referência conferida em 20/12/2026. Datas são previstas e podem mudar. Sabe Mais não é a banca nem órgão oficial. As aulas são material de apoio, não substituem o estudo integral das leis; atualidades exigem acompanhamento até a prova.</p>
        <a href={course.officialUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline">Conferir avisos e retificações na FURB ↗</a>
      </div>

      <nav aria-label="Seções da matéria da Guarda Municipal" className="flex flex-wrap gap-2">
        {sections.map(s => <button key={s.id} type="button" aria-current={section === s.id ? "page" : undefined} onClick={() => openSection(s.id)} className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold ${section === s.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}>{s.label}</button>)}
      </nav>

      {section === "inicio" && <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">{[["90 vagas", "85 ampla concorrência + 5 PcD"], ["28/02/2027", "Prova objetiva prevista"], ["50 questões", "Quatro áreas · nota mínima 6,00"]].map(([title, detail]) => <Card key={title}><p className="text-xl font-bold text-primary">{title}</p><p className="mt-2 text-sm text-muted-foreground">{detail}</p></Card>)}</div>
        <Card><h2 className="text-xl font-bold">Como estudar esta matéria</h2><p className="mt-3 text-sm leading-7">Leia o programa integral, estude as aulas por área, consulte os textos das leis e resolva as questões antes de abrir o gabarito. Dê atenção ao bloco Específicos, que vale 6,25 dos 10 pontos. A nota mínima não garante convocação ao TAF.</p><div className="mt-4 flex flex-wrap gap-3"><Button onClick={() => openSection("aulas")}><BookOpen className="mr-2 h-4 w-4" aria-hidden="true" />Começar a estudar</Button><Link to="/quiz" search={{ subject: subject.slug }} className="inline-flex min-h-11 items-center rounded-xl border border-primary px-4 text-sm font-semibold text-primary">Treinar no Quiz</Link></div></Card>
        <Card><h2 className="text-xl font-bold">Requisitos e informações do cargo</h2><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6">{course.requirements.map(r => <li key={r}>{r}</li>)}</ul><p className="mt-3 text-xs text-muted-foreground">Regras detalhadas: item 2 do edital. O pagamento da inscrição do concurso é realizado na FURB, não no Sabe Mais.</p></Card>
        <Card><h2 className="flex items-center gap-2 text-xl font-bold"><CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />Cronograma previsto</h2><dl className="mt-4 divide-y divide-border">{course.dates.map(d => <div key={d.event} className="grid gap-1 py-3 sm:grid-cols-2"><dt className="text-sm font-semibold">{d.event}</dt><dd className="text-sm leading-6 text-muted-foreground">{d.date}</dd></div>)}</dl><p className="mt-3 text-xs leading-6 text-muted-foreground">Todos os horários seguem Brasília. Consulte as páginas 1 e 2 na aba Edital integral para o calendário completo, inclusive recursos e divulgações intermediárias.</p></Card>
        <section aria-labelledby="guard-stages"><h2 id="guard-stages" className="mb-4 text-xl font-bold">Etapas e procedimentos</h2><div className="space-y-4">{course.stages.map(s => <Card key={s.title}><h3 className="font-bold">{s.title}</h3>{s.paragraphs.map(p => <p key={p} className="mt-3 text-sm leading-7 text-muted-foreground">{p}</p>)}</Card>)}</div></section>
      </div>}

      {section === "programa" && <section className="space-y-4"><h2 className="text-2xl font-bold">Programa integral — Anexo II</h2><p className="text-sm leading-6 text-muted-foreground">Transcrição do conteúdo programático da página 44. A banca pode cobrar variações dentro destes assuntos; não é possível prever todas as questões da prova.</p>{course.syllabus.map(s => <Card key={s.area}><h3 className="text-lg font-bold text-primary">{s.area}</h3><p className="mt-3 text-sm leading-8">{s.text}</p><div className="mt-4"><ReadAloudButton text={`${s.area}. ${s.text}`} /></div></Card>)}</section>}

      {section === "aulas" && <section aria-labelledby="guard-lessons"><h2 id="guard-lessons" className="text-2xl font-bold">Aulas por área</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Guias originais com explicação, exemplo e atividade comentada. Para aprofundar a legislação, faça também a leitura integral das fontes.</p><div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-border bg-card p-4"><label htmlFor="guard-lesson-search" className="text-sm font-semibold">Buscar aula</label><input id="guard-lesson-search" value={lessonQuery} onChange={e => setLessonQuery(e.target.value)} placeholder="Ex.: crase, ECA, flagrante" className="mt-2 min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm" /><label htmlFor="guard-area" className="mt-4 block text-sm font-semibold">Área do edital</label><select id="guard-area" value={area} onChange={e => setArea(e.target.value)} className="mt-2 min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm"><option value="">Todas as áreas</option>{course.syllabus.map(s => <option key={s.area}>{s.area}</option>)}</select><div className="mt-4 max-h-96 space-y-2 overflow-y-auto">{lessons.map(l => <button key={l.id} type="button" aria-pressed={selected?.id === l.id} onClick={() => openLesson(l.id)} className={`w-full rounded-xl border p-3 text-left ${selected?.id === l.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted"}`}><span className="block text-xs text-primary">{l.area}</span><span className="mt-1 block text-sm font-semibold">{l.title}</span></button>)}{!lessons.length && <p role="status" className="text-sm text-muted-foreground">Nenhuma aula encontrada.</p>}</div></div>
        {selected && <article id={`summary-${course.lessons.indexOf(selected)}`} className="rounded-2xl border border-border bg-card p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-wide text-primary">{selected.area}</p><h3 className="mt-2 text-2xl font-bold">{selected.title}</h3><p className="mt-3 text-xs leading-6 text-muted-foreground">Itens do programa: {selected.topics.join(" · ")}</p>{selected.paragraphs.map(p => <p key={p} className="mt-5 text-sm leading-8">{p}</p>)}<div className="mt-5 rounded-xl bg-primary/5 p-4"><h4 className="font-semibold">Exemplo explicado</h4><p className="mt-2 text-sm leading-7">{selected.example}</p></div><div className="mt-4"><ReadAloudButton text={`${selected.title}. ${selected.paragraphs.join(" ")}. Exemplo: ${selected.example}`} /></div><h4 className="mt-6 font-semibold">Exercício de fixação</h4><p className="mt-3 text-sm leading-7">{selected.practice.prompt}</p><textarea key={selected.id} rows={3} aria-label={`Sua resposta — ${selected.title}`} className="mt-3 w-full rounded-xl border border-input bg-background p-3 text-sm" /><details key={`answer-${selected.id}`} className="mt-3"><summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-primary">Ver gabarito comentado</summary><p className="text-sm leading-7 text-muted-foreground">{selected.practice.answer}</p></details><a href={selected.source.url} target="_blank" rel="noreferrer" className="mt-6 block text-sm font-semibold text-primary hover:underline">{selected.source.label} ↗</a><ContentReportDialog subjectSlug={subject.slug} contentId={selected.id} contentLabel={selected.title} /></article>}
      </div></section>}

      {section === "leis" && <section className="space-y-4"><h2 className="text-2xl font-bold">Leis e referências de estudo</h2><p className="text-sm leading-7 text-muted-foreground">As sete primeiras referências correspondem às normas expressamente citadas em Legislação, contando separadamente a LC 104/2024 que altera a lei municipal. Constituição, códigos e improbidade apoiam Conhecimentos Específicos. As normas externas podem ser atualizadas; confira a redação vigente e não memorize trechos revogados.</p>{course.laws.map(l => <Card key={l.label}><h3 className="font-bold">{l.label}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{l.guidance}</p><a href={l.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline">Consultar referência ↗</a></Card>)}<Card><h3 className="font-bold">LC 104/2024 — texto da publicação oficial</h3><p className="mt-2 text-xs leading-6 text-muted-foreground">Transcrição extraída do documento publicado, incluindo o Anexo C. A extração pode alterar a disposição de tabelas; confira o documento original. Esta é a publicação de 2024, não uma garantia de consolidação de alterações posteriores.</p><details className="mt-3"><summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-primary">Ler publicação e Estatuto da Guarda</summary><div className="max-h-[36rem] overflow-y-auto whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm leading-7">{course.localStatuteText}</div></details></Card></section>}

      {section === "exercicios" && <section className="space-y-4"><h2 className="text-2xl font-bold">Exercícios comentados</h2><p className="text-sm leading-7 text-muted-foreground">{course.lessons.length} atividades abertas e {subject.questions.length} questões de múltipla escolha. Questões autorais de fixação, não questões oficiais nem simulado com previsão de nota. Para responder com pontuação e sons de acerto/erro, use o Quiz.</p><Link to="/quiz" search={{ subject: subject.slug }} className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground">Abrir Quiz da Guarda Municipal</Link>
        {exerciseIndex >= 0 && subject.exercises[exerciseIndex] && <Card><h3 className="font-bold">Atividade encontrada na pesquisa</h3><p className="mt-3 text-sm leading-7">{subject.exercises[exerciseIndex]?.q}</p><details className="mt-3"><summary className="cursor-pointer py-3 text-sm font-semibold text-primary">Ver resposta</summary><p className="text-sm leading-7">{subject.exercises[exerciseIndex]?.a}</p></details></Card>}
        <div className="space-y-3">{subject.questions.map((q, i) => <details key={q.q} id={`quiz-${i}`} open={i === quizIndex || undefined} className="rounded-xl border border-border bg-card p-4"><summary className="min-h-11 cursor-pointer text-sm font-semibold leading-7">{i + 1}. {q.q}</summary><ol className="mt-3 space-y-2 text-sm leading-7">{q.options.map((o, j) => <li key={o}>{String.fromCharCode(65 + j)}) {o}</li>)}</ol><details className="mt-3"><summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-primary">Conferir alternativa e comentário</summary><p className="text-sm leading-7"><strong>{String.fromCharCode(65 + q.answer)}) {q.options[q.answer]}</strong> — {q.explanation}</p></details></details>)}</div>
      </section>}

      {section === "edital" && <section className="space-y-4"><h2 className="text-2xl font-bold">Edital integral — {course.noticePages.length} páginas</h2><p className="text-sm leading-7 text-muted-foreground">Consulte todo o edital e os cinco anexos. A transcrição pode perder a disposição de tabelas e figuras; o documento original prevalece. Consulte a FURB para retificações posteriores.</p><a href={course.noticeUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline">Abrir documento oficial com tabelas e figuras ↗</a><div className="flex flex-wrap items-center gap-3"><label htmlFor="guard-notice-page" className="text-sm font-semibold">Página do edital</label><select id="guard-notice-page" value={noticePage} onChange={e => setNoticePage(Number(e.target.value))} className="min-h-11 rounded-lg border border-input bg-card px-3 text-sm">{course.noticePages.map(p => <option key={p.page} value={p.page}>Página {p.page}</option>)}</select><Button variant="outline" disabled={noticePage <= 1} onClick={() => setNoticePage(p => p - 1)}>Anterior</Button><Button variant="outline" disabled={noticePage >= course.noticePages.length} onClick={() => setNoticePage(p => p + 1)}>Próxima</Button></div><article className="whitespace-pre-wrap break-words rounded-2xl border border-border bg-card p-5 text-sm leading-7 sm:p-8" aria-label={`Texto da página ${noticePage}`}>{page?.text}</article></section>}
    </div>
  </SiteLayout>;
}