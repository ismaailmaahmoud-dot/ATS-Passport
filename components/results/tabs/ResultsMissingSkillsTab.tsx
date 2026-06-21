"use client";

import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { detailedMissingSkills } from "../data";
import type { MissingSkillItem, TabKey } from "../types";
import {
  DetailBlock,
  FixPlanCard,
  getSkillPriorityTone,
  MiniMetric,
  SideAdviceCard,
  TabSectionHeader,
} from "./ResultsTabShared";

export function ResultsMissingSkillsTab({
  onOpenTab,
}: {
  onOpenTab: (tab: TabKey) => void;
}) {
  const highPriorityCount = detailedMissingSkills.filter(
    (item) => item.priority === "High",
  ).length;

  return (
    <section className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <ProductCard className="p-5">
        <TabSectionHeader
          eyebrow={`${detailedMissingSkills.length} skills found`}
          title="Missing skills to consider"
          description="Add these only when they honestly match your real experience, projects, coursework, or practical training."
        />

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <MiniMetric label="High priority" value={highPriorityCount} />
          <MiniMetric label="Suggested sections" value="Skills + Experience" />
          <MiniMetric label="Safety rule" value="Proof first" />
        </div>

        <div className="mt-5 grid gap-3">
          {detailedMissingSkills.map((item) => (
            <MissingSkillCard
              key={item.skill}
              item={item}
              onOpenRecommendations={() => onOpenTab("recommendations")}
            />
          ))}
        </div>
      </ProductCard>

      <div className="space-y-4">
        <FixPlanCard
          title="Best way to add missing skills"
          items={[
            "Start with high-priority skills only.",
            "Add the skill inside a real bullet, not just the skills list.",
            "Include proof: project, task, tool, or measurable result.",
            "Skip any skill you cannot defend in an interview.",
          ]}
        />

        <SideAdviceCard
          title="Truth guard"
          items={[
            "Do not add fake skills.",
            "Use skills inside real bullet points.",
            "Connect each skill to a project, task, or result.",
          ]}
        />
      </div>
    </section>
  );
}

function MissingSkillCard({
  item,
  onOpenRecommendations,
}: {
  item: MissingSkillItem;
  onOpenRecommendations: () => void;
}) {
  return (
    <article className="rounded-[14px] border border-[#dde5ee] bg-[#fbfdff] p-4 transition hover:border-[#ff5f72]/35 hover:bg-white [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:hover:border-[#ff7b86]/25">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <strong className="text-[14px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
              {item.skill}
            </strong>

            <ProductStatusPill
              tone={getSkillPriorityTone(item.priority)}
              className="h-7 px-2.5 text-[10.5px]"
            >
              {item.priority}
            </ProductStatusPill>
          </div>

          <p className="mt-1 text-[12px] font-bold text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
            {item.category}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenRecommendations}
          className="inline-flex h-8 shrink-0 items-center justify-center rounded-[9px] border border-[#dde5ee] bg-white px-3 text-[11.5px] font-extrabold text-[#d94b5f] transition hover:border-[#ff5f72]/50 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]"
        >
          {item.action}
        </button>
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <DetailBlock label="Where to add" value={item.whereToAdd} />
        <DetailBlock label="Evidence needed" value={item.evidenceHint} />
      </div>

      <p className="mt-3 rounded-[12px] border border-[#dde5ee] bg-white px-3 py-2 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.03] [html[data-theme='dark']_&]:text-white/58">
        {item.advice}
      </p>
    </article>
  );
}
