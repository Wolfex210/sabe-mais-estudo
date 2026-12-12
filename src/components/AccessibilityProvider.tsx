import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ACCESSIBILITY_STORAGE_KEY, defaultAccessibilityPreferences, parseAccessibilityPreferences, type AccessibilityPreferences } from "@/lib/accessibility-preferences";

type AccessibilityContextValue = {
  preferences: AccessibilityPreferences;
  setTextScale: (textScale: AccessibilityPreferences["textScale"]) => void;
  toggleHighContrast: () => void;
  toggleReduceMotion: () => void;
  resetAccessibility: () => void;
};

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function useAccessibility() {
  const value = useContext(AccessibilityContext);
  if (!value) throw new Error("AccessibilityProvider não encontrado");
  return value;
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(defaultAccessibilityPreferences);

  useEffect(() => {
    try {
      setPreferences(parseAccessibilityPreferences(window.localStorage.getItem(ACCESSIBILITY_STORAGE_KEY)));
    } catch {
      // Os valores padrão continuam utilizáveis quando o armazenamento está bloqueado.
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${preferences.textScale}%`;
    root.dataset["contrast"] = preferences.highContrast ? "high" : "standard";
    root.dataset["motion"] = preferences.reduceMotion ? "reduce" : "standard";
    try {
      window.localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // A alteração vale para a sessão mesmo sem armazenamento persistente.
    }
  }, [preferences]);

  const setTextScale = useCallback((textScale: AccessibilityPreferences["textScale"]) => {
    setPreferences((current) => ({ ...current, textScale }));
  }, []);
  const toggleHighContrast = useCallback(() => {
    setPreferences((current) => ({ ...current, highContrast: !current.highContrast }));
  }, []);
  const toggleReduceMotion = useCallback(() => {
    setPreferences((current) => ({ ...current, reduceMotion: !current.reduceMotion }));
  }, []);
  const resetAccessibility = useCallback(() => setPreferences(defaultAccessibilityPreferences), []);

  const value = useMemo(() => ({ preferences, setTextScale, toggleHighContrast, toggleReduceMotion, resetAccessibility }), [preferences, setTextScale, toggleHighContrast, toggleReduceMotion, resetAccessibility]);
  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}
