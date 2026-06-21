"use client";

import { useTranslation } from "react-i18next";
import { LockIcon } from "@/components/icons/AnalyzeIcons";

export function AnalyzeTermsNote() {
  const { t } = useTranslation("app");

  return (
    <div className="flex flex-col items-center justify-center gap-2 px-4 text-center text-[11.5px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/58 sm:flex-row">
      <LockIcon className="h-4 w-4 shrink-0 text-[#66758b] [html[data-theme='dark']_&]:text-white/38" />

      <span>
        {t("analyze.terms.text", {
          defaultValue: "By continuing, you agree to our",
        })}{" "}
        <button
          type="button"
          className="font-semibold text-[#d94b5f] underline underline-offset-4 transition hover:text-[#ff5f72] [html[data-theme='dark']_&]:text-[#ff9aa5]"
        >
          {t("analyze.terms.terms", {
            defaultValue: "Terms of Service",
          })}
        </button>{" "}
        {t("analyze.terms.and", {
          defaultValue: "and",
        })}{" "}
        <button
          type="button"
          className="font-semibold text-[#d94b5f] underline underline-offset-4 transition hover:text-[#ff5f72] [html[data-theme='dark']_&]:text-[#ff9aa5]"
        >
          {t("analyze.terms.privacy", {
            defaultValue: "Privacy Policy",
          })}
        </button>
        .
      </span>
    </div>
  );
}
