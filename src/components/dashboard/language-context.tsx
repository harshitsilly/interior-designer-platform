"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { type Language, t as translate } from "@/lib/translations";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof import("@/lib/translations").translations.en) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [choice,setChoice]=useState<Language|null>(null)
  const saved=useSyncExternalStore(()=>()=>{},()=>window.localStorage.getItem("worker-language"),()=>null)
  const language=choice??(saved==="en"?"en":"hi")
  function setLanguage(lang:Language){setChoice(lang);localStorage.setItem("worker-language",lang)}
  const t = (
    key: keyof typeof import("@/lib/translations").translations.en,
  ): string => {
    return translate(key, language);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
