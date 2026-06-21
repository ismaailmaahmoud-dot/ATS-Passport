"use client";

import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { SparklesIcon } from "@/components/icons/AnalyzeIcons";
import type { AnalysisStatus } from "./types";

type AnalyzeStartCardProps = {
  canStart: boolean;
  analysisStatus: AnalysisStatus;
  actionHint: string;
};

export function AnalyzeStartCard({
  canStart,
  analysisStatus,
  actionHint,
}: AnalyzeStartCardProps) {
  const { t } = useTranslation("app");
  const isAnalyzing = analysisStatus === "analyzing";

  return (
    <ProductCard className="p-4 sm:p-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center">
        <div className="flex items-start gap-3 text-start">
          <ProductIconBadge tone="rose" size="md">
            <span className="text-[13px] font-semibold">3</span>
          </ProductIconBadge>

          <div>
            <h2 className="ats-card-title text-[18px]">
              {t("analyze.start.title", {
                defaultValue: "Ready to start your AI analysis?",
              })}
            </h2>

            <p className="ats-muted-text mt-1.5 max-w-xl text-[12.5px] leading-5">
              {t("analyze.start.description", {
                defaultValue:
                  "Our AI will compare your CV with the job description and provide a detailed match report.",
              })}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-stretch gap-2.5">
          <ProductButton
            type="submit"
            variant="primary"
            size="lg"
            disabled={!canStart || isAnalyzing}
            className="min-h-11 w-full"
          >
            <SparklesIcon
              className={`h-4 w-4 ${isAnalyzing ? "animate-spin" : ""}`}
            />

            {isAnalyzing
              ? t("analyze.actions.loading", {
                  defaultValue: "Running AI analysis...",
                })
              : t("analyze.actions.start", {
                  defaultValue: "Start AI Analysis",
                })}
          </ProductButton>

          <p className="text-center text-[11.5px] font-semibold text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {actionHint}
          </p>
        </div>
      </div>
    </ProductCard>
  );
}
