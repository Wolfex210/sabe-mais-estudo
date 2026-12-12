import { useEffect, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isPortugueseFemaleVoice, readingVoiceSettings, selectReadingVoice, splitReadingText } from "@/lib/reading-voice";

export function ReadAloudButton({ text, label = "Ouvir este conteúdo" }: { text: string; label?: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [message, setMessage] = useState("");
  const [voiceNotice, setVoiceNotice] = useState("");
  const activeRef = useRef(false);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    // Trigger voice loading early; some browsers populate the list asynchronously.
    window.speechSynthesis.getVoices();
  }, []);

  useEffect(() => () => {
    activeRef.current = false;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function stop() {
    activeRef.current = false;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setMessage("Leitura interrompida.");
  }

  function speak() {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      setMessage("A leitura em voz alta não está disponível neste navegador.");
      return;
    }
    if (speaking) {
      stop();
      return;
    }
    const chunks = splitReadingText(text);
    if (!chunks.length) {
      setMessage("Não há texto para ler.");
      return;
    }
    window.speechSynthesis.cancel();
    activeRef.current = true;
    setSpeaking(true);
    setMessage("Leitura iniciada.");
    const speakChunk = (index: number) => {
      const chunk = chunks[index];
      if (!activeRef.current || !chunk) {
        if (activeRef.current) {
          activeRef.current = false;
          setSpeaking(false);
          setMessage("Leitura concluída.");
        }
        return;
      }
      const utterance = new SpeechSynthesisUtterance(chunk.trim());
      const voice = selectReadingVoice(window.speechSynthesis.getVoices());
      utterance.lang = voice?.lang ?? "pt-BR";
      Object.assign(utterance, readingVoiceSettings);
      if (voice) utterance.voice = voice;
      setVoiceNotice(voice && isPortugueseFemaleVoice(voice) ? "" : "A voz feminina depende das vozes disponíveis no seu aparelho. Usando a voz disponível.");
      utterance.onend = () => speakChunk(index + 1);
      utterance.onerror = () => {
        if (!activeRef.current) return;
        activeRef.current = false;
        setSpeaking(false);
        setMessage("Não foi possível concluir a leitura. Tente novamente.");
      };
      window.speechSynthesis.speak(utterance);
    };
    speakChunk(0);
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <Button type="button" variant="outline" onClick={speak} aria-pressed={speaking} data-no-click-sound>
        {speaking ? <Square className="mr-2 h-4 w-4" aria-hidden="true" /> : <Volume2 className="mr-2 h-4 w-4" aria-hidden="true" />}
        {speaking ? "Parar leitura" : label}
      </Button>
      <span className="sr-only" role="status" aria-live="polite">{message}</span>
      {voiceNotice && <span className="text-xs text-muted-foreground" role="status">{voiceNotice}</span>}
      {message && !speaking && <span className="text-xs text-muted-foreground" aria-hidden="true">{message}</span>}
    </div>
  );
}
