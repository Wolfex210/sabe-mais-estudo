export const SOUND_STORAGE_KEY = "sabe-mais:sound-enabled:v1";

/** Sons ficam ativados por padrão; somente a escolha explícita "off" os desliga. */
export function readSoundPreference(value: string | null) {
  return value !== "off";
}
