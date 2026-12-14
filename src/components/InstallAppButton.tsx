import { useEffect, useState } from "react";
import { CheckCircle2, Chrome, Download, Monitor, Search, Smartphone } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

type NavigatorWithStandalone = Navigator & { standalone?: boolean };

/** Botão de instalação com o prompt nativo do Chrome e alternativa guiada. */
export function InstallAppButton() {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [installMessage, setInstallMessage] = useState("");

  useEffect(() => {
    const displayMode = window.matchMedia("(display-mode: standalone)");
    const updateInstalled = () => {
      setInstalled(displayMode.matches || (navigator as NavigatorWithStandalone).standalone === true);
    };
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setHelpOpen(false);
    };

    updateInstalled();
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);
    displayMode.addEventListener("change", updateInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
      displayMode.removeEventListener("change", updateInstalled);
    };
  }, []);

  const openInstallHelp = () => {
    setInstallMessage("");
    setHelpOpen(true);
  };

  const handleInstall = async () => {
    if (installed) return;
    if (!installPrompt) {
      setInstallMessage("O Chrome ainda não ofereceu a instalação direta nesta página. Siga o tutorial acima para concluir pelo menu do navegador.");
      return;
    }

    setInstalling(true);
    setInstallMessage("");
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      setInstallPrompt(null);
      if (choice.outcome === "accepted") {
        setInstalled(true);
        setHelpOpen(false);
      } else {
        setInstallMessage("A instalação foi cancelada. Quando quiser, toque em “Instalar aplicativo” para tentar novamente.");
      }
    } catch {
      setInstallPrompt(null);
      setInstallMessage("Não foi possível abrir a instalação automática. Siga o tutorial acima para instalar pelo menu do Chrome.");
    } finally {
      setInstalling(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openInstallHelp}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/15"
        aria-label={installed ? "Sabe Mais instalado; ver informações" : "Instalar o Sabe Mais pelo Chrome"}
        title={installed ? "Sabe Mais instalado" : "Instalar o Sabe Mais pelo Chrome"}
      >
        {installed ? <CheckCircle2 className="h-4 w-4" /> : <Download className="h-4 w-4" />}
        <span className="hidden sm:inline">{installed ? "App instalado" : installing ? "Instalando…" : "Instalar app"}</span>
      </button>

      <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              {installed ? <CheckCircle2 className="h-6 w-6" /> : <Chrome className="h-6 w-6" />}
            </div>
            <DialogTitle className="text-2xl">
              {installed ? "O Sabe Mais já está instalado" : "Instale o Sabe Mais pelo Chrome"}
            </DialogTitle>
            <DialogDescription className="leading-relaxed">
              {installed
                ? "Abra o aplicativo pelo ícone Sabe Mais na tela inicial ou na lista de aplicativos do aparelho."
                : "A instalação é gratuita e não precisa passar pela Play Store. Escolha como você está acessando:"}
            </DialogDescription>
          </DialogHeader>

          {!installed && (
            <div className="grid gap-4 sm:grid-cols-2">
              <section className="rounded-2xl border border-border bg-card p-5" aria-labelledby="install-desktop">
                <Monitor className="h-6 w-6 text-primary" />
                <h3 id="install-desktop" className="mt-3 font-bold text-foreground">No computador</h3>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>Abra o Sabe Mais no Chrome.</li>
                  <li>Clique no ícone de instalação na barra de endereço. Se ele não aparecer, abra o menu <strong className="text-foreground">⋮</strong>.</li>
                  <li>Escolha <strong className="text-foreground">Salvar e compartilhar → Instalar Sabe Mais</strong> e confirme.</li>
                </ol>
              </section>

              <section className="rounded-2xl border border-border bg-card p-5" aria-labelledby="install-android">
                <Smartphone className="h-6 w-6 text-primary" />
                <h3 id="install-android" className="mt-3 font-bold text-foreground">No celular Android</h3>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>Abra o Sabe Mais no Chrome.</li>
                  <li>Toque no menu <strong className="text-foreground">⋮</strong>, no canto superior.</li>
                  <li>Toque em <strong className="text-foreground">Instalar app</strong> ou <strong className="text-foreground">Adicionar à tela inicial</strong> e confirme.</li>
                </ol>
              </section>
            </div>
          )}

          {!installed && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleInstall}
                disabled={installing}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-bold text-primary-foreground shadow-soft transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary/90 disabled:cursor-wait disabled:opacity-70"
              >
                <Download className="h-5 w-5" />
                {installing ? "Abrindo instalação…" : "Instalar aplicativo"}
              </button>
              <p className="text-center text-xs text-muted-foreground">O Chrome pedirá sua confirmação para concluir a instalação.</p>
              {installMessage && <p role="status" className="rounded-xl bg-secondary/70 p-3 text-center text-sm leading-relaxed text-foreground">{installMessage}</p>}
            </div>
          )}

          <div className="flex gap-3 rounded-2xl bg-secondary/70 p-4">
            <Search className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Encontrou o Sabe Mais pelo Google?</strong> Toque no resultado para abrir o site no Chrome e siga as instruções acima. O Google mostra o site; quem faz a instalação é o Chrome.
            </p>
          </div>

          {!installed && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              Se a opção não aparecer, abra o endereço publicado em uma aba normal do Chrome, sem navegação anônima, e atualize o navegador. Dentro do preview do editor, a instalação pode não ser oferecida.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
