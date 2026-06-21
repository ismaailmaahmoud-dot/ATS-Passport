"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n, {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
} from "@/lib/i18n/client";

type I18nProviderProps = {
  children: ReactNode;
};

function setDocumentDirection(language: string) {
  const direction = language === "ar" ? "rtl" : "ltr";

  document.documentElement.lang = language;
  document.documentElement.dir = direction;
}

export function I18nProvider({ children }: I18nProviderProps) {
  useEffect(() => {
    const savedLanguage =
      localStorage.getItem(LANGUAGE_STORAGE_KEY) || DEFAULT_LANGUAGE;

    i18n.changeLanguage(savedLanguage);
    setDocumentDirection(savedLanguage);
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
