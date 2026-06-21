"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { ResultsSparklesIcon } from "@/components/icons/ResultsIcons";
import { detailedRecommendations } from "../data";
import type { RecommendationImpact, TabKey } from "../types";
import { getImpactTone, SideAdviceCard } from "./ResultsTabShared";

export function ResultsRecommendationsTab({
  onOpenTab,
}: {
  onOpenTab: (tab: TabKey) => void;
}) {
  return (
    <section className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="grid gap-4">
        {detailedRecommendations.map((item) => (
          <RecommendationCard
            key={item.title}
            item={item}
            onOpenImprovedCv={() => onOpenTab("improvedCv")}
          />
        ))}
      </div>

      <div className="space-y-4">
        <ProductCard variant="soft" className="p-5">
          <ProductIconBadge tone="rose">
            <ResultsSparklesIcon className="h-5 w-5" />
          </ProductIconBadge>

          <h3 className="mt-4 text-[17px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            Apply the safest edits first
          </h3>

          <p className="mt-2 text-[13px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            Start with the summary rewrite, then add honest JD keywords, then
            quantify the strongest experience bullets.
          </p>

          <Link
            href="/improve-cv"
            className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-[#ff5f72] px-4 text-[12.5px] font-bold text-white shadow-[0_6px_14px_rgba(255,95,114,0.16)] transition hover:bg-[#d94b5f]"
          >
            Apply recommendations
            <ResultsSparklesIcon className="h-4 w-4" />
          </Link>
        </ProductCard>

        <SideAdviceCard
          title="Recommended order"
          items={[
            "Rewrite professional summary.",
            "Add keywords inside real achievements.",
            "Quantify results with numbers.",
            "Rescan after applying changes.",
          ]}
        />
      </div>
    </section>
  );
}

function RecommendationCard({
  item,
  onOpenImprovedCv,
}: {
  item: {
    title: string;
    impact: RecommendationImpact;
    area: string;
    description: string;
    rewritePreview: string;
    actionLabel: string;
    nextStep: string;
  };
  onOpenImprovedCv: () => void;
}) {
  return (
    <ProductCard className="p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex gap-3">
          <ProductIconBadge
            tone={item.impact === "High impact" ? "rose" : "amber"}
          >
            <ResultsSparklesIcon className="h-5 w-5" />
          </ProductIconBadge>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[16px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
                {item.title}
              </h2>

              <ProductStatusPill tone={getImpactTone(item.impact)}>
                {item.impact}
              </ProductStatusPill>
            </div>

            <p className="mt-1 text-[12px] font-black uppercase tracking-[0.12em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
              {item.area}
            </p>

            <p className="mt-2 text-[13px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
              {item.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-[14px] border border-[#ff5f72]/18 bg-[#fff7f8] p-4 [html[data-theme='dark']_&]:border-[#ff7b86]/18 [html[data-theme='dark']_&]:bg-[#ff7b86]/8">
        <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
          Suggested rewrite angle
        </p>

        <p className="mt-2 text-[13px] font-semibold leading-6 text-[#121827] [html[data-theme='dark']_&]:text-white/78">
          {item.rewritePreview}
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-[14px] border border-[#dde5ee] bg-[#fbfdff] p-4 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
          {item.nextStep}
        </p>

        <div className="flex shrink-0 flex-wrap gap-2">
          <Link
            href="/improve-cv"
            className="inline-flex h-9 items-center justify-center rounded-[9px] bg-[#ff5f72] px-3 text-[11.5px] font-extrabold text-white transition hover:bg-[#d94b5f]"
          >
            {item.actionLabel}
          </Link>

          <button
            type="button"
            onClick={onOpenImprovedCv}
            className="inline-flex h-9 items-center justify-center rounded-[9px] border border-[#dde5ee] bg-white px-3 text-[11.5px] font-extrabold text-[#121827] transition hover:border-[#ff5f72]/50 hover:text-[#d94b5f] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
          >
            View preview
          </button>
        </div>
      </div>
    </ProductCard>
  );
}
