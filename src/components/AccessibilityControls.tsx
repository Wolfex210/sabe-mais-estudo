import { Accessibility, Contrast, RotateCcw, Type, ZapOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAccessibility } from "@/components/AccessibilityProvider";

function PreferenceSwitch({ checked, onChange, label, description }: { checked: boolean; onChange: () => void; label: string; description: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border p-4">
      <div><p className="text-sm font-semibold text-foreground">{label}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p></div>
      <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange} className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors ${checked ? "border-primary bg-primary" : "border-border bg-muted"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow-sm transition-transform ${checked ? "translate-x-6" : "translate-x-0.5"}`} aria-hidden="true" />
      </button>
    </div>
  );
}

export function AccessibilityControls() {
  const { preferences, setTextScale, toggleHighContrast, toggleReduceMotion, resetAccessibility } = useAccessibility();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Abrir opções de acessibilidade" title="Acessibilidade" className="h-11 w-11 shrink-0">
          <Accessibility className="h-4 w-4" aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Accessibility className="h-5 w-5 text-primary" aria-hidden="true" />Acessibilidade e conforto</DialogTitle>
          <DialogDescription>Ajuste a apresentação neste dispositivo. Seus textos e respostas continuam selecionáveis.</DialogDescription>
        </DialogHeader>
        <section aria-labelledby="text-size-title" className="rounded-xl border border-border p-4">
          <div className="flex items-center gap-2"><Type className="h-4 w-4 text-primary" aria-hidden="true" /><h3 id="text-size-title" className="text-sm font-semibold">Tamanho das letras</h3></div>
          <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="Tamanho das letras">
            {([100, 115, 130] as const).map((scale) => <button key={scale} type="button" aria-pressed={preferences.textScale === scale} onClick={() => setTextScale(scale)} className={`min-h-11 rounded-lg border px-2 text-sm font-semibold ${preferences.textScale === scale ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>{scale === 100 ? "Padrão" : scale === 115 ? "Grande" : "Maior"}</button>)}
          </div>
        </section>
        <PreferenceSwitch checked={preferences.highContrast} onChange={toggleHighContrast} label="Contraste reforçado" description="Escurece textos e contornos para facilitar a leitura." />
        <PreferenceSwitch checked={preferences.reduceMotion} onChange={toggleReduceMotion} label="Reduzir animações" description="Desativa movimentos decorativos. A configuração do aparelho também é respeitada." />
        <div className="rounded-xl bg-secondary p-4 text-xs leading-5 text-muted-foreground"><p className="flex items-center gap-2 font-semibold text-foreground"><Contrast className="h-4 w-4" aria-hidden="true" />Navegação e audição</p><p className="mt-2">Use Tab para percorrer os controles e Enter ou Espaço para ativá-los. Nas trilhas, o botão Ouvir este conteúdo usa a voz disponível no seu aparelho.</p></div>
        <Button variant="outline" onClick={resetAccessibility}><RotateCcw className="mr-2 h-4 w-4" aria-hidden="true" />Restaurar padrões visuais</Button>
        <p className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"><ZapOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Os sons podem ser ativados ou desativados pelo botão de alto-falante no topo.</p>
      </DialogContent>
    </Dialog>
  );
}
