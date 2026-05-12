"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useTransition,
  useState,
} from "react";

type Language = "es" | "en";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es");
  const [, startTransition] = useTransition();

  useEffect(() => {
    const stored = localStorage.getItem("language");

    if (stored === "en" || stored === "es") {
      startTransition(() => {
        setLanguageState(stored);
      });
    }
  }, [startTransition]);

  const setLanguage = (nextLanguage: Language) => {
    localStorage.setItem("language", nextLanguage);
    setLanguageState(nextLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguageContext() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguageContext must be used within LanguageProvider");
  }

  return context;
}
