"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { t as translate, localeFor, isMachineDrafted, type LangCode, type StringKey } from "@/lib/i18n";
import { DEFAULT_PREFS, parsePrefs, type Prefs, type TextScale } from "@/lib/prefs";

export const PREFS_STORAGE_KEY = "cm-prefs";

type Ctx = {
  prefs: Prefs;
  setLang: (l: LangCode) => void;
  setTextScale: (s: TextScale) => void;
  setHighContrast: (v: boolean) => void;
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
  locale: string;
  machineDrafted: boolean;
};

const PrefsContext = createContext<Ctx | null>(null);

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);

  useEffect(() => {
    setPrefs(parsePrefs(window.localStorage.getItem(PREFS_STORAGE_KEY)));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = prefs.lang;
    root.style.setProperty("--text-scale", String(prefs.textScale));
    if (prefs.highContrast) root.dataset.contrast = "high";
    else delete root.dataset.contrast;
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* storage unavailable: prefs last for this visit only */
    }
  }, [prefs]);

  const setLang = useCallback((lang: LangCode) => setPrefs((p) => ({ ...p, lang })), []);
  const setTextScale = useCallback((textScale: TextScale) => setPrefs((p) => ({ ...p, textScale })), []);
  const setHighContrast = useCallback((highContrast: boolean) => setPrefs((p) => ({ ...p, highContrast })), []);

  const value = useMemo<Ctx>(
    () => ({
      prefs,
      setLang,
      setTextScale,
      setHighContrast,
      t: (key, vars) => translate(prefs.lang, key, vars),
      locale: localeFor(prefs.lang),
      machineDrafted: isMachineDrafted(prefs.lang),
    }),
    [prefs, setLang, setTextScale, setHighContrast],
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs(): Ctx {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used inside <PrefsProvider>");
  return ctx;
}

/** Inline script that applies stored prefs before first paint (avoids a flash). */
export const PREFS_BOOT_SCRIPT = `(function(){try{var p=JSON.parse(localStorage.getItem("${PREFS_STORAGE_KEY}")||"{}");var r=document.documentElement;if(typeof p.textScale==="number")r.style.setProperty("--text-scale",String(p.textScale));if(p.highContrast)r.dataset.contrast="high";if(typeof p.lang==="string")r.lang=p.lang;}catch(e){}})();`;
