import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Volume2, VolumeX } from "lucide-react";
import { readSoundPreference, SOUND_STORAGE_KEY } from "@/lib/sound-preference";
import { Button } from "@/components/ui/button";

type AnswerKind = "correct" | "wrong";
type FeedbackContextValue = {
  soundEnabled: boolean;
  toggleSound: () => void;
  playAnswer: (kind: AnswerKind) => void;
};

const FeedbackContext = createContext<FeedbackContextValue | null>(null);

export function useFeedback() {
  const value = useContext(FeedbackContext);
  if (!value) throw new Error("FeedbackProvider não encontrado");
  return value;
}

function isInteractive(target: EventTarget | null) {
  if (!(target instanceof Element)) return null;
  const element = target.closest(
    'button:not(:disabled), a[href], [role="button"]:not([aria-disabled="true"]), [role="tab"]:not([aria-disabled="true"]), summary',
  );
  if (!(element instanceof HTMLElement) || element.hasAttribute("data-no-ripple")) return null;
  return element;
}

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const enabledRef = useRef(true);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      const enabled = readSoundPreference(window.localStorage.getItem(SOUND_STORAGE_KEY));
      enabledRef.current = enabled;
      setSoundEnabled(enabled);
    } catch {
      // O som continua ativado por padrão quando a preferência não pode ser lida.
    }
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const animate = (element: HTMLElement, x: number, y: number) => {
      element.classList.remove("sabe-interaction-pop");
      void element.offsetWidth;
      element.classList.add("sabe-interaction-pop");
      window.setTimeout(() => element.classList.remove("sabe-interaction-pop"), 320);

      if (reduceMotion.matches || document.documentElement.dataset["motion"] === "reduce") return;
      const ripple = document.createElement("span");
      ripple.className = "sabe-tap-ripple";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      document.body.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 600);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const element = isInteractive(event.target);
      if (element) animate(element, event.clientX, event.clientY);
    };
    const onClick = (event: MouseEvent) => {
      const element = isInteractive(event.target);
      if (!element) return;
      if (enabledRef.current && !element.hasAttribute("data-no-click-sound")) {
        try {
          const context = audioRef.current ?? new AudioContext();
          audioRef.current = context;
          void context.resume().catch(() => {});
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          const start = context.currentTime + 0.005;
          oscillator.type = "sine";
          oscillator.frequency.setValueAtTime(850, start);
          oscillator.frequency.exponentialRampToValueAtTime(420, start + 0.055);
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(0.045, start + 0.006);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.065);
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(start);
          oscillator.stop(start + 0.075);
          oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
        } catch {
          // Navegação continua funcionando quando o aparelho não permite áudio.
        }
      }
      if (event.detail !== 0) return;
      const rect = element.getBoundingClientRect();
      animate(element, rect.left + rect.width / 2, rect.top + rect.height / 2);
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => () => {
    void audioRef.current?.close();
  }, []);

  const playAnswer = useCallback((kind: AnswerKind) => {
    if (!enabledRef.current) return;
    try {
      const context = audioRef.current ?? new AudioContext();
      audioRef.current = context;
      void context.resume().catch(() => {});

      const notes = kind === "correct"
        ? [{ frequency: 523.25, offset: 0 }, { frequency: 659.25, offset: 0.075 }, { frequency: 783.99, offset: 0.15 }]
        : [{ frequency: 246.94, offset: 0 }, { frequency: 185, offset: 0.12 }];
      const start = context.currentTime + 0.015;

      for (const note of notes) {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const noteStart = start + note.offset;
        const duration = kind === "correct" ? 0.2 : 0.24;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(note.frequency, noteStart);
        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.exponentialRampToValueAtTime(kind === "correct" ? 0.09 : 0.065, noteStart + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + duration);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(noteStart);
        oscillator.stop(noteStart + duration + 0.02);
        oscillator.onended = () => {
          oscillator.disconnect();
          gain.disconnect();
        };
      }

      if ("vibrate" in navigator) {
        navigator.vibrate(kind === "correct" ? 18 : [28, 35, 28]);
      }
    } catch {
      // O feedback visual continua funcionando em aparelhos sem áudio ou vibração.
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((current) => {
      const next = !current;
      enabledRef.current = next;
      try { window.localStorage.setItem(SOUND_STORAGE_KEY, next ? "on" : "off"); } catch {}
      return next;
    });
  }, []);

  const value = useMemo(() => ({ soundEnabled, toggleSound, playAnswer }), [soundEnabled, toggleSound, playAnswer]);
  return <FeedbackContext.Provider value={value}>{children}</FeedbackContext.Provider>;
}

export function SoundToggle() {
  const { soundEnabled, toggleSound } = useFeedback();
  const label = soundEnabled ? "Desativar sons" : "Ativar sons";
  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={toggleSound}
      data-no-click-sound
      aria-label={label}
      aria-pressed={soundEnabled}
      title={soundEnabled ? "Sons ativados" : "Sons desativados"}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
    >
      {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      <span className="sr-only">{soundEnabled ? "Sons ativados" : "Sons desativados"}</span>
    </Button>
  );
}
