"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { SparklesIcon, UploadCloudIcon } from "@/components/icons/AnalyzeIcons";

export function AnalyzeHeader() {
  const { t } = useTranslation("app");

  return (
    <header className="flex flex-col gap-3 border-b border-[color:var(--analyze-border)] pb-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="text-start">
        <p className="ats-accent-label mb-1.5">
          {t("analyze.breadcrumb", {
            defaultValue: "CV Analysis",
          })}
        </p>

        <h1 className="max-w-[760px] text-[28px] font-bold leading-[1.08] tracking-[-0.04em] text-[color:var(--analyze-text)] sm:text-[32px] lg:text-[34px]">
          {t("analyze.title", {
            defaultValue: "Analyze your CV",
          })}
        </h1>

        <p className="mt-1.5 max-w-[700px] text-[13px] font-medium leading-5 text-[color:var(--analyze-muted)]">
          {t("analyze.subtitle", {
            defaultValue:
              "Upload your CV and paste the job description to get an AI-powered match score, missing skills, keyword gaps, and clear recommendations.",
          })}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 lg:justify-end">
        <ProductStatusPill tone="rose" className="gap-2">
          <SparklesIcon className="h-4 w-4" />
          {t("analyze.header.aiReady", {
            defaultValue: "AI match report",
          })}
        </ProductStatusPill>

        <Link
          href="/build-cv"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-[#d8e0ea] bg-white px-4 text-[12.5px] font-semibold text-[#121827] transition hover:bg-[#f8fafc] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
        >
          <UploadCloudIcon className="h-4 w-4" />
          {t("analyze.header.noCv", {
            defaultValue: "Build CV instead",
          })}
        </Link>

        <ProductButton variant="primary" size="md">
          <SparklesIcon className="h-4 w-4" />
          {t("analyze.header.sampleFlow", {
            defaultValue: "Use sample JD",
          })}
        </ProductButton>
      </div>
    </header>
  );
}
