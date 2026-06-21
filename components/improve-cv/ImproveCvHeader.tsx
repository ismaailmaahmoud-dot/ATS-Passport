"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ImproveCvIcon } from "./ImproveCvIcons";

type ImproveCvHeaderProps = {
  onImproveAll: () => void;
  canImproveAll: boolean;
};

export function ImproveCvHeader({
  onImproveAll,
  canImproveAll,
}: ImproveCvHeaderProps) {
  const { t } = useTranslation("app");

  return (
    <header className="flex flex-col gap-3 border-b border-[#dde5ee] pb-4 [html[data-theme='dark']_&]:border-white/10 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-3">
        <Link
          href="/analyze"
          aria-label={t("improveCv.header.backToAnalysis", {
            defaultValue: "Back to analysis",
          })}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#dde5ee] bg-white text-[#121827] transition hover:border-[#ff5f72] hover:text-[#ff5f72] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:text-white"
        >
          <ImproveCvIcon name="arrowLeft" className="h-[18px] w-[18px]" />
        </Link>

        <div className="text-start">
          <p className="ats-accent-label mb-1.5">
            {t("improveCv.header.eyebrow", {
              defaultValue: "CV improvement",
            })}
          </p>

          <h1 className="max-w-[820px] text-[28px] font-bold leading-[1.08] tracking-[-0.04em] text-[#121827] [html[data-theme='dark']_&]:text-white sm:text-[32px] lg:text-[34px]">
            {t("improveCv.header.title", {
              defaultValue: "Improve your CV for this job",
            })}
          </h1>

          <p className="mt-1.5 max-w-[650px] text-[13px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t("improveCv.header.description", {
              defaultValue:
                "Review safe, practical edits that improve your CV/JD match while keeping every change honest and ATS-friendly.",
            })}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 lg:justify-end">
        <Link
          href="/analyze"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-[#d8e0ea] bg-white px-4 text-[12.5px] font-semibold text-[#121827] transition hover:border-[#ff5f72]/45 hover:bg-[#f8fafc] hover:text-[#d94b5f] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
        >
          <ImproveCvIcon name="upload" className="h-4 w-4" />

          {t("improveCv.header.replaceCv", {
            defaultValue: "Replace CV",
          })}
        </Link>

        <ProductButton
          type="button"
          variant="primary"
          size="md"
          onClick={onImproveAll}
          disabled={!canImproveAll}
          className="disabled:pointer-events-none disabled:opacity-60"
        >
          <ImproveCvIcon name="sparkles" className="h-4 w-4" />

          {canImproveAll
            ? t("improveCv.header.applySafeFixes", {
                defaultValue: "Apply safe fixes",
              })
            : t("improveCv.header.safeFixesApplied", {
                defaultValue: "Safe fixes applied",
              })}
        </ProductButton>
      </div>
    </header>
  );
}
