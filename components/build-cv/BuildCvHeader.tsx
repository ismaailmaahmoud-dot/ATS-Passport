import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { BuildCvIcon } from "./BuildCvIcons";

export function BuildCvHeader() {
  const { t } = useTranslation("app");

  return (
    <header className="flex flex-col gap-3 border-b border-[#dde5ee] pb-4 [html[data-theme='dark']_&]:border-white/10 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-3">
        <Link
          href="/analyze"
          aria-label={t("buildCv.header.backToAnalyze", {
            defaultValue: "Back to analysis",
          })}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#dde5ee] bg-white text-[#121827] transition hover:border-[#ff5f72] hover:text-[#ff5f72] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:text-white"
        >
          <BuildCvIcon name="arrowLeft" className="h-[18px] w-[18px]" />
        </Link>

        <div className="max-w-[720px] text-start">
          <p className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
            {t("buildCv.header.eyebrow", {
              defaultValue: "CV Builder",
            })}
          </p>

          <h1 className="max-w-[760px] text-[28px] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#121827] [html[data-theme='dark']_&]:text-white sm:text-[32px] lg:text-[34px]">
            {t("buildCv.header.title", {
              defaultValue: "Build a better CV for this job",
            })}
          </h1>

          <p className="mt-1.5 max-w-[640px] text-[13px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t("buildCv.header.subtitle", {
              defaultValue:
                "Turn your experience into a clear, ATS-friendly CV matched to the job description.",
            })}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 lg:justify-end">
        <ProductStatusPill tone="slate" className="gap-2">
          <BuildCvIcon
            name="check"
            className="h-4 w-4 text-emerald-600 [html[data-theme='dark']_&]:text-emerald-300"
          />
          {t("buildCv.header.saved", { defaultValue: "Saved" })}
        </ProductStatusPill>

        <ProductButton variant="neutral" size="md">
          <BuildCvIcon name="sliders" className="h-4 w-4" />
          {t("buildCv.header.previewSettings", {
            defaultValue: "Preview settings",
          })}
        </ProductButton>

        <ProductButton variant="neutral" size="md">
          <BuildCvIcon name="download" className="h-4 w-4" />
          {t("buildCv.header.downloadCv", {
            defaultValue: "Download CV",
          })}
        </ProductButton>
      </div>
    </header>
  );
}
