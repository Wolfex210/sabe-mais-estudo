import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, BookOpen, WifiOff } from "lucide-react";
import type { Reinforcement } from "@/lib/reinforcement";
import { ReadAloudButton } from "@/components/ReadAloudButton";
import { ContentReportDialog } from "@/components/ContentReportDialog";
import { buildOfflineDocument, downloadOfflineDocument } from "@/lib/offline-export";

type Props = { sheet: Reinforcement; rows: string[][] };

export function ReinforcementView({ sheet, rows }: Props) {
  const [showAnswers, setShowAnswers] = useState(false);

  function download() {
    const csv = "\ufeff" + rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `sabe-mais-${sheet.id}-reforco.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function downloadOffline() {
    const html = buildOfflineDocument({
      title: `Caderno de reforço — ${sheet.nome}`,
      subject: sheet.nome,
      sections: [
        ...sheet.topicos.map((topic) => ({ title: topic.titulo, paragraphs: [topic.explicacao, `Exemplo resolvido: ${topic.exemplo_resolvido.enunciado}`, topic.exemplo_resolvido.resolucao] })),
        { title: "Exercícios de aplicação", paragraphs: ["Resolva sem consultar o gabarito e depois compare cada etapa."], exercises: sheet.exercicios.map((exercise) => ({ label: `${exercise.n}. ${exercise.tipo} · ${exercise.dificuldade}`, prompt: exercise.enunciado, answer: sheet.gabarito.find((answer) => answer.n === exercise.n)?.resposta ?? "Gabarito não cadastrado." })) },
      ],
      sources: [{ label: "Base Nacional Comum Curricular — Ministério da Educação", url: "https://basenacionalcomum.mec.gov.br/" }],
    });
    downloadOfflineDocument(`sabe-mais-${sheet.id}-offline.html`, html);
  }

  return <section id="reinforcement" className="space-y-6" aria-labelledby="reinforcement-heading">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div><h2 id="reinforcement-heading" className="flex items-center gap-2 text-xl font-bold text-foreground"><BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />Caderno de reforço — {sheet.nome}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{sheet.etapa_sugerida} · {sheet.dificuldade}</p></div>
      <div className="flex flex-wrap gap-2"><Button variant="outline" onClick={download}><Download className="mr-2 h-4 w-4" aria-hidden="true" />Baixar planilha</Button><Button variant="outline" onClick={downloadOffline}><WifiOff className="mr-2 h-4 w-4" aria-hidden="true" />Baixar para estudar offline</Button></div>
    </div>
    {sheet.topicos.map((topic, index) => <article key={topic.titulo} id={`reinforcement-topic-${index}`} className="border-b border-border pb-6">
      <h3 className="text-lg font-semibold text-foreground">{topic.titulo}</h3>
      <p className="mt-3 whitespace-pre-line text-sm leading-7 text-foreground">{topic.explicacao}</p>
      <div className="mt-4 border-l-2 border-primary pl-4"><h4 className="text-sm font-semibold text-primary">Exemplo resolvido</h4><p className="mt-2 text-sm font-medium">{topic.exemplo_resolvido.enunciado}</p><p className="mt-2 text-sm leading-7 text-muted-foreground">{topic.exemplo_resolvido.resolucao}</p></div>
      <div className="mt-4"><ReadAloudButton text={`${topic.titulo}. ${topic.explicacao} Exemplo resolvido. ${topic.exemplo_resolvido.enunciado} ${topic.exemplo_resolvido.resolucao}`} /></div>
    </article>)}
    <div><h3 className="text-lg font-bold">Exercícios de aplicação</h3>
      <p className="mt-2 text-sm text-muted-foreground">As atividades variam em formato e dificuldade. Tente resolver antes de abrir cada comentário.</p>
      <ol className="mt-4 space-y-5">{sheet.exercicios.map(ex => <li id={`reinforcement-exercise-${ex.n}`} key={ex.n} className="border-b border-border pb-5">
        <p className="text-xs font-semibold text-primary">{ex.n}. {ex.tipo} · {ex.dificuldade}</p><p className="mt-2 text-sm leading-7">{ex.enunciado}</p>
        <textarea aria-label={`Resposta do exercício ${ex.n}`} rows={3} className="mt-3 w-full rounded-lg border border-border bg-background p-3 text-sm" />
        <details open={showAnswers} className="mt-3"><summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-primary">Gabarito comentado</summary><p className="mt-2 text-sm leading-7 text-muted-foreground">{sheet.gabarito.find(answer => answer.n === ex.n)?.resposta}</p></details>
      </li>)}</ol>
      <Button className="mt-5" variant="outline" onClick={() => setShowAnswers(!showAnswers)}>{showAnswers ? "Ocultar gabaritos" : "Mostrar gabaritos"}</Button>
    </div>
    <footer className="rounded-xl border border-border bg-secondary/50 p-4">
      <p className="text-sm font-semibold text-foreground">Referências e qualidade do material</p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">Conteúdo atualizado em 12/12/2026. Referência curricular geral: <a href="https://basenacionalcomum.mec.gov.br/" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">Base Nacional Comum Curricular — Ministério da Educação</a>. A ordem dos assuntos pode variar entre escolas.</p>
      <ContentReportDialog subjectSlug={sheet.id} contentId="reinforcement" contentLabel={`Caderno de reforço — ${sheet.nome}`} />
    </footer>
  </section>;
}
