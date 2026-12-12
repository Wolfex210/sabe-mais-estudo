import { useState } from "react";
import { Flag, Send } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { submitContentReport } from "@/lib/content-report.functions";
import type { ContentReportCategory } from "@/lib/content-report";

export function ContentReportDialog({ subjectSlug, contentId, contentLabel }: { subjectSlug: string; contentId: string; contentLabel: string }) {
  const submit = useServerFn(submitContentReport);
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<ContentReportCategory>("conceito");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function send() {
    setBusy(true);
    setStatus("");
    try {
      const result = await submit({ data: { subjectSlug, contentId, category, message, pagePath: `/materias/${subjectSlug}` } });
      if (!result.ok) { setStatus(result.error); return; }
      setStatus("Aviso registrado para análise. Obrigado por ajudar a melhorar o conteúdo.");
      setMessage("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Não foi possível enviar. Tente novamente.");
    } finally { setBusy(false); }
  }

  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild><Button variant="ghost" size="sm"><Flag className="mr-2 h-4 w-4" aria-hidden="true" />Informar erro</Button></DialogTrigger>
    <DialogContent>
      <DialogHeader><DialogTitle>Informar erro no conteúdo</DialogTitle><DialogDescription>Conte o que precisa de correção em “{contentLabel}”. Não inclua senhas ou dados pessoais.</DialogDescription></DialogHeader>
      <label className="block text-sm font-semibold" htmlFor={`report-category-${contentId}`}>Tipo de problema</label>
      <select id={`report-category-${contentId}`} value={category} onChange={(event) => setCategory(event.target.value as ContentReportCategory)} className="min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm">
        <option value="conceito">Explicação ou conceito</option><option value="exercicio">Enunciado de exercício</option><option value="gabarito">Resposta ou gabarito</option><option value="fonte">Fonte ou referência</option><option value="outro">Outro problema</option>
      </select>
      <label className="block text-sm font-semibold" htmlFor={`report-message-${contentId}`}>O que encontrou?</label>
      <textarea id={`report-message-${contentId}`} value={message} onChange={(event) => setMessage(event.target.value)} minLength={10} maxLength={1500} rows={5} className="w-full rounded-lg border border-border bg-background p-3 text-sm" placeholder="Ex.: no segundo passo do exemplo, o resultado deveria ser…" />
      <p className="text-xs text-muted-foreground">{message.length}/1500 caracteres · mínimo de 10</p>
      {status && <p role="status" className="rounded-lg bg-secondary p-3 text-sm text-foreground">{status}</p>}
      <Button onClick={() => void send()} disabled={busy || message.trim().length < 10}><Send className="mr-2 h-4 w-4" aria-hidden="true" />{busy ? "Enviando…" : "Enviar aviso"}</Button>
    </DialogContent>
  </Dialog>;
}
