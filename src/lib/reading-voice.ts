type ReadingVoice = { name: string; lang: string };

// Web Speech exposes no gender field; use known Portuguese female voice names.
const femaleNames = /\b(francisca|thalita|maria|luciana|fernanda|joana|catarina|helena|female|feminina)\b/i;

export function isPortugueseFemaleVoice(voice: ReadingVoice): boolean {
  return /^pt(?:[-_]|$)/i.test(voice.lang) && femaleNames.test(voice.name);
}

export function selectReadingVoice<T extends ReadingVoice>(voices: readonly T[]): T | undefined {
  const portuguese = voices.filter((voice) => /^pt(?:[-_]|$)/i.test(voice.lang));
  const score = (voice: T) =>
    (isPortugueseFemaleVoice(voice) ? 100 : 0) +
    (/^pt[-_]br$/i.test(voice.lang) ? 20 : 0) +
    (/natural|neural|online/i.test(voice.name) ? 10 : 0);
  return [...portuguese].sort((a, b) => score(b) - score(a))[0];
}

export const readingVoiceSettings = { rate: 0.93, pitch: 1.03, volume: 0.85 };

export function splitReadingText(text: string): string[] {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  const sentences = clean.split(/(?<=[.!?])\s+/);
  return sentences.flatMap((sentence) => {
    const chunks: string[] = [];
    let chunk = "";
    for (const word of sentence.trim().split(" ")) {
      if (chunk && chunk.length + word.length + 1 > 280) {
        chunks.push(chunk);
        chunk = "";
      }
      chunk += `${chunk ? " " : ""}${word}`;
    }
    if (chunk) chunks.push(chunk);
    return chunks;
  });
}