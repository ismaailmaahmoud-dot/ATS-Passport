"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enApp from "../../public/locales/en/app.json";
import arApp from "../../public/locales/ar/app.json";

export const DEFAULT_LANGUAGE = "en";
export const LANGUAGE_STORAGE_KEY = "app_lang";

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { app: enApp },
      ar: { app: arApp },
    },
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    ns: ["app"],
    defaultNS: "app",
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });
}

export default i18n;
