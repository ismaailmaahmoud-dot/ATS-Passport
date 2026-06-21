"use client";

import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { detailedMissingKeywords } from "../data";
import type { MissingKeywordItem, TabKey } from "../types";
import {
  FixPlanCard,
  getKeywordPriorityTone,
  MiniMetric,
  SideAdviceCard,
  TabSectionHeader,
} from "./ResultsTabShared";

export function ResultsMissingKeywordsTab({
  onOpenTab,
}: {
  onOpenTab: (tab: TabKey) => void;
}) {
  const criticalCount = detailedMissingKeywords.filter(
    (item) => item.priority === "Critical",
  ).length;

  return (
    <section className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <ProductCard className="p-5">
        <TabSectionHeader
          eyebrow={`${detailedMissingKeywords.length} keyword gaps`}
          title="Missing keywords from the job description"
          description="These are important JD terms. Use them naturally where they fit your real experience instead of forcing them into the CV."
        />

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <MiniMetric label="Critical gaps" value={criticalCount} />
          <MiniMetric label="Best placement" value="Experience" />
          <MiniMetric label="Keyword rule" value="Natural use" />
        </div>

        <div className="mt-5 overflow-hidden rounded-[14px] border border-[#dde5ee] [html[data-theme='dark']_&]:border-white/10">
          <div className="hidden grid-cols-[minmax(0,1.1fr)_120px_120px_minmax(0,1.3fr)_110px] gap-3 border-b border-[#dde5ee] bg-[#fbfdff] px-4 py-3 text-[10.5px] font-black uppercase tracking-[0.12em] text-[#66758b] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white/45 lg:grid">
            <span>Keyword</span>
            <span>Coverage</span>
            <span>Priority</span>
            <span>Suggested placement</span>
            <span className="text-end">Action</span>
          </div>

          {detailedMissingKeywords.map((item) => (
            <MissingKeywordRow
              key={item.keyword}
              item={item}
              onOpenRecommendations={() => onOpenTab("recommendations")}
            />
          ))}
        </div>
      </ProductCard>

      <div className="space-y-4">
        <FixPlanCard
          title="Keyword placement plan"
          items={[
            "Use critical keywords first.",
            "Put technical keywords in experience bullets.",
            "Put tool names in skills only when true.",
            "Avoid repeating the same keyword unnaturally.",
          ]}
        />

        <SideAdviceCard
          title="Keyword rule"
          items={[
            "Do not keyword-stuff.",
            "Prefer keywords inside achievements.",
            "Use exact wording from the JD when honest.",
          ]}
        />
      </div>
    </section>
  );
}

function MissingKeywordRow({
  item,
  onOpenRecommendations,
}: {
  item: MissingKeywordItem;
  onOpenRecommendations: () => void;
}) {
  return (
    <div className="grid gap-3 border-b border-[#dde5ee] px-4 py-4 last:border-b-0 [html[data-theme='dark']_&]:border-white/10 lg:grid-cols-[minmax(0,1.1fr)_120px_120px_minmax(0,1.3fr)_110px] lg:items-center">
      <div>
        <strong className="block text-[13px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
          {item.keyword}
        </strong>

        <p className="mt-1 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58 lg:hidden">
          {item.suggestion}
        </p>
      </div>

      <KeywordCoverage found={item.found} expected={item.expected} />

      <ProductStatusPill
        tone={getKeywordPriorityTone(item.priority)}
        className="h-7 w-fit px-2.5 text-[10.5px]"
      >
        {item.priority}
      </ProductStatusPill>

      <div>
        <strong className="text-[12px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
          {item.placement}
        </strong>

        <p className="mt-1 hidden text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58 lg:block">
          {item.suggestion}
        </p>
      </div>

      <button
        type="button"
        onClick={onOpenRecommendations}
        className="inline-flex h-8 items-center justify-center rounded-[9px] border border-[#dde5ee] bg-white px-3 text-[11.5px] font-extrabold text-[#d94b5f] transition hover:border-[#ff5f72]/50 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]"
      >
        Plan edit
      </button>
    </div>
  );
}

function KeywordCoverage({
  found,
  expected,
}: {
  found: number;
  expected: number;
}) {
  const progress = expected > 0 ? Math.min(100, (found / expected) * 100) : 0;

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-black uppercase tracking-[0.1em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45 lg:hidden">
          Coverage
        </span>

        <strong className="text-[12px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
          {found}/{expected}
        </strong>
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200/80 [html[data-theme='dark']_&]:bg-white/10">
        <div
          className="h-full rounded-full bg-[#ff5f72]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
