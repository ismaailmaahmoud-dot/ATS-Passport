"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import {
  ResultsArrowIcon,
  ResultsFileIcon,
  ResultsSparklesIcon,
} from "@/components/icons/ResultsIcons";
import { downloadResultsReport } from "./utils/downloadResultsReport";

export function ResultsHeader() {
  const { t } = useTranslation("app");
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadReport = async () => {
    if (isDownloading) return;

    try {
      setIsDownloading(true);
      await downloadResultsReport();
    } catch (error) {
      console.error("Failed to download report:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <header className="flex flex-col gap-3 border-b border-[#dde5ee] pb-4 [html[data-theme='dark']_&]:border-white/10 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-3">
        <Link
          href="/analyze"
          aria-label={t("results.header.backToAnalyze", {
            defaultValue: "Back to analysis",
          })}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#dde5ee] bg-white text-[#121827] transition hover:border-[#ff5f72] hover:text-[#ff5f72] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:text-white"
        >
          <ResultsArrowIcon className="h-[18px] w-[18px] rotate-180 rtl:rotate-0" />
        </Link>

        <div className="text-start">
          <p className="ats-accent-label mb-1">
            {t("results.header.eyebrow", {
              defaultValue: "CV Analysis Results",
            })}
          </p>

          <h1 className="max-w-[820px] text-[28px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#121827] [html[data-theme='dark']_&]:text-white sm:text-[32px] lg:text-[34px]">
            {t("results.header.title", {
              defaultValue: "Your CV match report is ready",
            })}
          </h1>

          <p className="ats-muted-text mt-1.5 max-w-[700px]">
            {t("results.header.description", {
              defaultValue:
                "See your match score, strengths, missing skills, keyword gaps, and the best next step to improve your CV.",
            })}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 lg:justify-end">
        <ProductStatusPill tone="emerald" className="gap-2">
          <ResultsSparklesIcon className="h-4 w-4" />
          {t("results.header.ready", { defaultValue: "Report ready" })}
        </ProductStatusPill>

        <Link
          href="/analyze"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-[#d8e0ea] bg-white px-4 text-[12.5px] font-semibold text-[#121827] transition hover:bg-[#f8fafc] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
        >
          <ResultsArrowIcon className="h-4 w-4 rotate-180 rtl:rotate-0" />
          {t("results.header.rescan", { defaultValue: "Rescan" })}
        </Link>

        <button
          type="button"
          onClick={handleDownloadReport}
          disabled={isDownloading}
          aria-busy={isDownloading}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-[#d8e0ea] bg-white px-4 text-[12.5px] font-semibold text-[#121827] transition hover:border-[#ff5f72]/45 hover:bg-[#f8fafc] hover:text-[#d94b5f] disabled:pointer-events-none disabled:opacity-60 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
        >
          <ResultsFileIcon className="h-4 w-4" />
          {isDownloading
            ? t("results.header.preparingDownload", {
                defaultValue: "Preparing...",
              })
            : t("results.header.download", {
                defaultValue: "Download Report",
              })}
        </button>
      </div>
    </header>
  );
}
