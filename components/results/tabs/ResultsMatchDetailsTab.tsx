"use client";

import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { ResultsCheckIcon } from "@/components/icons/ResultsIcons";
import { scoreItems } from "../data";
import type { ScoreTone, TabKey } from "../types";
import { getScoreBarClass, getScoreTone } from "./ResultsTabShared";

type StatusTone = "rose" | "amber" | "emerald";

export function ResultsMatchDetailsTab({
  onOpenTab,
}: {
  onOpenTab: (tab: TabKey) => void;
}) {
  return (
    <section className="mt-4 grid gap-4 lg:grid-cols-2">
      {scoreItems.map((item) => (
        <ProductCard key={item.key} className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-[18px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
                {item.title}
              </h2>

              <p className="mt-2 text-[13px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
                {item.description}
              </p>
            </div>

            <ProductStatusPill tone={getScoreTone(item.tone)}>
              {item.score}%
            </ProductStatusPill>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200/70 [html[data-theme='dark']_&]:bg-white/10">
            <div
              className={`h-full rounded-full ${getScoreBarClass(item.tone)}`}
              style={{ width: `${item.score}%` }}
            />
          </div>

          <MatchStatusCard
            status={item.status}
            score={item.score}
            tone={item.tone}
          />
        </ProductCard>
      ))}

      <ProductCard className="p-5 lg:col-span-2">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center">
          <div>
            <h2 className="text-[18px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
              What this means
            </h2>

            <p className="mt-2 text-[13px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
              Your CV is already strong, but it can become more targeted. The
              biggest lift will come from improving keyword coverage, adding
              stronger proof for key frontend skills, and making achievements
              more measurable.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenTab("missingKeywords")}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-[#dde5ee] bg-white px-4 text-[12.5px] font-extrabold text-[#121827] transition hover:border-[#ff5f72]/50 hover:text-[#d94b5f] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
          >
            View keyword gaps
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </ProductCard>
    </section>
  );
}

function MatchStatusCard({
  status,
  score,
  tone,
}: {
  status: string;
  score: number;
  tone: ScoreTone;
}) {
  const statusTone = getMatchStatusTone(status, score, tone);

  return (
    <div
      className={`mt-4 rounded-[14px] border px-4 py-3 ${getMatchStatusCardClass(
        statusTone,
      )}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] ${getMatchStatusIconBoxClass(
              statusTone,
            )}`}
          >
            <ResultsCheckIcon
              className={`h-4 w-4 ${getMatchStatusIconClass(statusTone)}`}
            />
          </span>

          <div>
            <p className="text-[10.5px] font-black uppercase tracking-[0.13em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
              Status insight
            </p>

            <p className="mt-1 text-[13px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/62">
              {getMatchStatusCopy(status, score)}
            </p>
          </div>
        </div>

        <ProductStatusPill
          tone={statusTone}
          className="h-7 shrink-0 px-2.5 text-[10.5px]"
        >
          {status}
        </ProductStatusPill>
      </div>
    </div>
  );
}

function getMatchStatusTone(
  status: string,
  score: number,
  fallbackTone: ScoreTone,
): StatusTone {
  const normalizedStatus = status.toLowerCase();

  if (normalizedStatus.includes("excellent")) return "emerald";
  if (normalizedStatus.includes("strong")) return "emerald";
  if (normalizedStatus.includes("good")) return "amber";
  if (normalizedStatus.includes("missing")) return "rose";
  if (normalizedStatus.includes("weak")) return "rose";

  if (score >= 85) return "emerald";
  if (score >= 75) return "amber";

  return fallbackTone;
}

function getMatchStatusCardClass(tone: StatusTone) {
  if (tone === "emerald") {
    return "border-emerald-200 bg-emerald-50/80 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10";
  }

  if (tone === "amber") {
    return "border-amber-200 bg-amber-50/80 [html[data-theme='dark']_&]:border-amber-400/20 [html[data-theme='dark']_&]:bg-amber-400/10";
  }

  return "border-[#ff5f72]/25 bg-[#fff0f2] [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10";
}

function getMatchStatusIconBoxClass(tone: StatusTone) {
  if (tone === "emerald") {
    return "bg-emerald-100 [html[data-theme='dark']_&]:bg-emerald-400/15";
  }

  if (tone === "amber") {
    return "bg-amber-100 [html[data-theme='dark']_&]:bg-amber-400/15";
  }

  return "bg-[#ffe3e7] [html[data-theme='dark']_&]:bg-[#ff7b86]/15";
}

function getMatchStatusIconClass(tone: StatusTone) {
  if (tone === "emerald") {
    return "text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300";
  }

  if (tone === "amber") {
    return "text-amber-700 [html[data-theme='dark']_&]:text-amber-300";
  }

  return "text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]";
}

function getMatchStatusCopy(status: string, score: number) {
  const normalizedStatus = status.toLowerCase();

  if (normalizedStatus.includes("excellent")) {
    return "This area is highly aligned. Keep it stable and focus on lower-scoring gaps first.";
  }

  if (normalizedStatus.includes("strong")) {
    return "This is a strong signal. Add one proof-based bullet to make it even more convincing.";
  }

  if (normalizedStatus.includes("good")) {
    return "Good foundation, but this section still needs targeted keywords or stronger measurable evidence.";
  }

  if (score < 75) {
    return "This area needs attention. Prioritize it before downloading or rescanning your CV.";
  }

  return "This section is acceptable, but small targeted edits can improve the total match score.";
}
