import { useEffect, useState } from "react";
import { BookOpenCheck, CheckCircle2, Clock3, Download, ListChecks, Route } from "lucide-react";
import type { LearningUnit } from "@/lib/learning-content";
import { Button } from "@/components/ui/button";
import { ReadAloudButton } from "@/components/ReadAloudButton";
import { ContentReportDialog } from "@/components/ContentReportDialog";
import { buildOfflineDocument, downloadOfflineDocument } from "@/lib/offline-export";

const practiceLevels = ["Inicial", "Aplicação", "Análise", "Desafio"];

export function LearningPathView({ slug, subjectName, units, selectedId: requestedId }: { slug: string; subjectName: string; units: readonly LearningUnit[]; selectedId?: string | undefined }) {
  const [selectedId, setSelectedId] = useState(requestedId ?? units[0]?.id ?? "");
  useEffect(() => { if (requestedId && units.some((unit) => unit.id === requestedId)) setSelectedId(requestedId); }, [requestedId, units]);
  const selected = units.find((unit) => unit.id === selectedId) ?? units[0];
  if (!selected) return null;

  function downloadOffline() {
    const html = buildOfflineDocument({
      title: `Trilha guiada — ${subjectName}`,
      subject: subjectName,
      sections: units.map((unit) => ({
        title: unit.title,
        paragraphs: [
          `Etapa: ${unit.stage}. Tempo estimado: ${unit.estimatedMinutes} minutos.`,
          `Objetivos: ${unit.objectives.join(" ")}`,
          `Antes de começar: ${unit.prerequisites.join(" ")}`,
          ...unit.explanation.split(/\n\s*\n/),
          `Exemplo resolvido: ${unit.workedExample.prompt}`,
          unit.workedExample.solution,
          `Próximo passo: ${unit.nextStep}`,
        ],
        exercises: unit.practices.map((practice, index) => ({ label: practiceLevels[index] ?? `Exercício ${index + 1}`, prompt: practice.prompt, answer: practice.commentedAnswer })),
      })),
      sources: units.flatMap((unit) => unit.sources),
    });
    downloadOfflineDocument(`sabe-mais-${slug}-trilha-offline.html`, html);
  }

  return <section aria-labelledby="learning-path-title" className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-6">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary"><Route className="h-4 w-4" aria-hidden="true" />Aprenda na ordem certa</p><h2 id="learning-path-title" className="mt-2 text-xl font-bold text-foreground">Trilha guiada de {subjectName}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Veja o que aprender primeiro, confira os pré-requisitos, pratique em dificuldade crescente e siga para o próximo passo.</p></div>
      <Button variant="outline" onClick={downloadOffline}><Download className="mr-2 h-4 w-4" aria-hidden="true" />Baixar trilha offline</Button>
    </div>

    <div className="mt-5 grid gap-2 sm:grid-cols-2" role="group" aria-label={`Unidades da trilha de ${subjectName}`}>
      {units.map((unit, index) => <button key={unit.id} type="button" aria-pressed={selected.id === unit.id} onClick={() => setSelectedId(unit.id)} className={`min-h-16 rounded-xl border p-4 text-left transition-colors ${selected.id === unit.id ? "border-primary bg-card shadow-soft" : "border-border bg-background hover:border-primary/50"}`}><span className="text-xs font-bold text-primary">Etapa {index + 1} · {unit.estimatedMinutes} min</span><span className="mt-1 block text-sm font-semibold text-foreground">{unit.title}</span></button>)}
    </div>

    <article id={`learning-unit-${selected.id}`} className="mt-5 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-muted-foreground"><span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{selected.stage}</span><span className="inline-flex items-center gap-1"><Clock3 className="h-4 w-4" aria-hidden="true" />{selected.estimatedMinutes} minutos</span></div>
      <h3 className="mt-4 text-2xl font-bold text-foreground">{selected.title}</h3>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <section className="rounded-xl bg-secondary p-4"><h4 className="flex items-center gap-2 text-sm font-semibold"><ListChecks className="h-4 w-4 text-primary" aria-hidden="true" />O que você vai aprender</h4><ul className="mt-3 space-y-2">{selected.objectives.map((objective) => <li key={objective} className="flex gap-2 text-sm leading-6"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{objective}</li>)}</ul></section>
        <section className="rounded-xl bg-secondary p-4"><h4 className="flex items-center gap-2 text-sm font-semibold"><BookOpenCheck className="h-4 w-4 text-primary" aria-hidden="true" />Antes de começar</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">{selected.prerequisites.map((prerequisite) => <li key={prerequisite}>{prerequisite}</li>)}</ul></section>
      </div>

      <div className="mt-6 space-y-4">{selected.explanation.split(/\n\s*\n/).map((paragraph, index) => <p key={index} className="text-sm leading-7 text-foreground">{paragraph}</p>)}</div>
      <div className="mt-5 rounded-xl border-l-4 border-primary bg-primary/5 p-4"><h4 className="font-semibold text-foreground">Exemplo resolvido passo a passo</h4><p className="mt-2 text-sm font-medium leading-6">{selected.workedExample.prompt}</p><p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">{selected.workedExample.solution}</p></div>
      <div className="mt-4"><ReadAloudButton text={`${selected.title}. Objetivos: ${selected.objectives.join(" ")}. ${selected.explanation}. Exemplo resolvido: ${selected.workedExample.prompt}. ${selected.workedExample.solution}`} /></div>

      <div className="mt-7"><h4 className="text-lg font-bold">Pratique em quatro níveis</h4><p className="mt-1 text-sm text-muted-foreground">Escreva sua resposta antes de abrir o comentário. Refazer depois do feedback ajuda a consolidar o aprendizado.</p><ol className="mt-4 space-y-4">{selected.practices.map((practice, index) => <li key={practice.prompt} className="rounded-xl border border-border p-4"><p className="text-xs font-bold uppercase tracking-wide text-primary">{index + 1}. {practiceLevels[index] ?? "Prática"}</p><p className="mt-2 text-sm leading-7">{practice.prompt}</p><textarea rows={3} aria-label={`Resposta da atividade ${index + 1} de ${selected.title}`} className="mt-3 w-full rounded-lg border border-border bg-background p-3 text-sm" /><details className="mt-2"><summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-primary">Ver gabarito comentado</summary><p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">{practice.commentedAnswer}</p></details></li>)}</ol></div>

      <div className="mt-6 rounded-xl bg-secondary p-4"><p className="text-sm font-semibold text-foreground">Próximo passo recomendado</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{selected.nextStep}</p></div>
      <footer className="mt-6 border-t border-border pt-4"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Fontes e atualização</p><p className="mt-2 text-xs text-muted-foreground">Conteúdo atualizado em {selected.updatedAt.split("-").reverse().join("/")}. As fontes são referências de estudo; a sequência pode variar entre escolas.</p><ul className="mt-3 space-y-2">{selected.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary hover:underline">{source.label} ↗</a></li>)}</ul><ContentReportDialog subjectSlug={slug} contentId={selected.id} contentLabel={selected.title} /></footer>
    </article>
  </section>;
}
