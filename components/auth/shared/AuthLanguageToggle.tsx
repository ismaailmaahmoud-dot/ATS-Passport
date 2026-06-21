"use client";

import { useTranslation } from "react-i18next";

export function AuthLanguageToggle() {
  const { i18n } = useTranslation("app");

  const isArabic = i18n.language?.startsWith("ar");
  const nextLanguage = isArabic ? "en" : "ar";
  const nextDir = nextLanguage === "ar" ? "rtl" : "ltr";

  const label = isArabic ? "EN" : "AR";
  const flag = isArabic ? "🇺🇸" : "🇪🇬";

  async function toggleLanguage() {
    await i18n.changeLanguage(nextLanguage);

    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextDir;
    localStorage.setItem("app_lang", nextLanguage);
  }

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={`Switch to ${nextLanguage === "ar" ? "Arabic" : "English"}`}
      title={`Switch to ${nextLanguage === "ar" ? "Arabic" : "English"}`}
      className="inline-flex h-9 min-w-[62px] items-center justify-center gap-1.5 rounded-full border border-[color:var(--auth-border)] bg-[var(--auth-card-strong)] px-2.5 text-[12px] font-extrabold text-[color:var(--auth-text)] shadow-lg shadow-[var(--auth-shadow)] backdrop-blur-xl transition hover:border-[#ff7b86]/35 hover:bg-[var(--auth-card-soft)]"
    >
      <span className="grid h-5 w-5 place-items-center rounded-full bg-white/8 text-[12px] leading-none">
        {flag}
      </span>

      <span>{label}</span>
    </button>
  );
}
