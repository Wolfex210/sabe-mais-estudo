import { useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";

/** Deterrents only: browsers cannot fully block screenshots or screen recording. */
export function ContentProtection({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [hidden, setHidden] = useState(false);
  const active = !!user;

  useEffect(() => {
    if (!active) return;
    const hide = () => setHidden(true);
    const show = () => setHidden(false);
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const meta = e.ctrlKey || e.metaKey;
      if (k === "printscreen" || (meta && e.shiftKey && ["s", "3", "4", "5"].includes(k)) || (meta && ["p", "s", "c", "u"].includes(k))) {
        e.preventDefault();
        hide();
        if (k === "printscreen") void navigator.clipboard?.writeText("").catch(() => {});
        setTimeout(show, 2500);
      }
    };
    const block = (e: Event) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, [contenteditable='true']")) return;
      e.preventDefault();
    };
    const onVis = () => (document.hidden ? hide() : show());
    window.addEventListener("blur", hide);
    window.addEventListener("focus", show);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    document.addEventListener("contextmenu", block);
    document.addEventListener("copy", block);
    document.addEventListener("cut", block);
    document.addEventListener("dragstart", block);
    document.documentElement.classList.add("protected-content");
    return () => {
      window.removeEventListener("blur", hide);
      window.removeEventListener("focus", show);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("copy", block);
      document.removeEventListener("cut", block);
      document.removeEventListener("dragstart", block);
      document.documentElement.classList.remove("protected-content");
    };
  }, [active]);

  const mark = user?.email ?? "";
  return (
    <>
      <div style={hidden ? { filter: "blur(24px)" } : undefined}>{children}</div>
      {active && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] select-none overflow-hidden opacity-[0.07] print:hidden">
          <div className="flex h-[200%] w-[200%] -translate-x-1/4 -translate-y-1/4 -rotate-[25deg] flex-wrap content-start gap-x-24 gap-y-20 text-sm font-semibold text-foreground">
            {Array.from({ length: 120 }, (_, i) => <span key={i}>{mark} · Sabe Mais</span>)}
          </div>
        </div>
      )}
      {active && hidden && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-background/90 p-6 text-center">
          <p className="max-w-sm text-lg font-semibold text-foreground">Conteúdo protegido. Volte para a janela do Sabe Mais para continuar estudando.</p>
        </div>
      )}
    </>
  );
}
