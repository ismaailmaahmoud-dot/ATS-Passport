import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import {
  ResultsCheckIcon,
  ResultsSparklesIcon,
} from "@/components/icons/ResultsIcons";
import type {
  KeywordPriority,
  RecommendationImpact,
  ScoreTone,
  SkillPriority,
} from "../types";

type PillTone = "rose" | "amber" | "emerald";

export function TabSectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#ff5f72]">
        {eyebrow}
      </p>

      <h2 className="mt-2 text-[19px] font-extrabold tracking-[-0.02em] text-[#121827] [html[data-theme='dark']_&]:text-white">
        {title}
      </h2>

      <p className="mt-2 max-w-3xl text-[13px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
        {description}
      </p>
    </div>
  );
}

export function DetailBlock({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[12px] border border-[#dde5ee] bg-white px-3 py-2 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.03]">
      <span className="block text-[10.5px] font-black uppercase tracking-[0.12em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
        {label}
      </span>

      <strong className="mt-1 block text-[12px] font-extrabold leading-5 text-[#121827] [html[data-theme='dark']_&]:text-white/78">
        {value}
      </strong>
    </div>
  );
}

export function FixPlanCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <ProductCard className="p-5">
      <ProductIconBadge tone="rose">
        <ResultsSparklesIcon className="h-5 w-5" />
      </ProductIconBadge>

      <h3 className="mt-4 text-[16px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
        {title}
      </h3>

      <ol className="mt-4 space-y-3">
        {items.map((item, index) => (
          <li key={item} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#fff0f2] text-[11px] font-black text-[#d94b5f] [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]">
              {index + 1}
            </span>

            <span className="text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
              {item}
            </span>
          </li>
        ))}
      </ol>
    </ProductCard>
  );
}

export function SideAdviceCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <ProductCard variant="soft" className="p-5">
      <ProductIconBadge tone="emerald">
        <ResultsCheckIcon className="h-5 w-5" />
      </ProductIconBadge>

      <h3 className="mt-4 text-[16px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
        {title}
      </h3>

      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-2 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58"
          >
            <ResultsCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            {item}
          </li>
        ))}
      </ul>
    </ProductCard>
  );
}

export function MiniMetric({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-[12px] border border-[#dde5ee] bg-[#fbfdff] px-3 py-3 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
      <span className="block text-[10.5px] font-black uppercase tracking-[0.12em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
        {label}
      </span>

      <strong className="mt-1 block text-[14px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
        {value}
      </strong>
    </div>
  );
}

export function ScoreChip({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-[12px] border px-3 py-2 ${
        accent
          ? "border-[#ff5f72]/25 bg-[#fff0f2] text-[#d94b5f] [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]"
          : "border-[#dde5ee] bg-white text-[#121827] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
      }`}
    >
      <span className="block text-[10px] font-black uppercase tracking-[0.12em] opacity-60">
        {label}
      </span>

      <strong className="mt-1 block text-[15px] font-black">{value}</strong>
    </div>
  );
}

export function getScoreTone(tone: ScoreTone): PillTone {
  if (tone === "emerald") return "emerald";
  if (tone === "amber") return "amber";
  return "rose";
}

export function getScoreBarClass(tone: ScoreTone) {
  if (tone === "emerald") return "bg-emerald-600";
  if (tone === "amber") return "bg-amber-500";
  return "bg-[#ff5f72]";
}

export function getSkillPriorityTone(priority: SkillPriority): PillTone {
  if (priority === "High") return "rose";
  if (priority === "Medium") return "amber";
  return "emerald";
}

export function getKeywordPriorityTone(priority: KeywordPriority): PillTone {
  if (priority === "Critical") return "rose";
  if (priority === "Important") return "amber";
  return "emerald";
}

export function getImpactTone(impact: RecommendationImpact): PillTone {
  return impact === "High impact" ? "emerald" : "amber";
}
