export const ACCESSIBILITY_STORAGE_KEY = "sabe-mais:acessibilidade:v1";

export type AccessibilityPreferences = {
  textScale: 100 | 115 | 130;
  highContrast: boolean;
  reduceMotion: boolean;
};

export const defaultAccessibilityPreferences: AccessibilityPreferences = {
  textScale: 100,
  highContrast: false,
  reduceMotion: false,
};

export function parseAccessibilityPreferences(raw: string | null): AccessibilityPreferences {
  if (!raw) return defaultAccessibilityPreferences;
  try {
    const value = JSON.parse(raw) as Partial<AccessibilityPreferences>;
    return {
      textScale: value.textScale === 115 || value.textScale === 130 ? value.textScale : 100,
      highContrast: value.highContrast === true,
      reduceMotion: value.reduceMotion === true,
    };
  } catch {
    return defaultAccessibilityPreferences;
  }
}
