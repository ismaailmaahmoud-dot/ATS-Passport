"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { ProductProgressBar } from "@/components/product/shared/ProductProgressBar";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import {
  ResultsAlertIcon,
  ResultsArrowIcon,
  ResultsCheckIcon,
  ResultsFileIcon,
  ResultsShieldIcon,
  ResultsSparklesIcon,
  ResultsTargetIcon,
} from "@/components/icons/ResultsIcons";
import {
  gaps,
  missingSkills,
  recommendations,
  scoreItems,
  strengths,
} from "./data";
import type { IconComponent, ScoreTone, TabKey } from "./types";
import styles from "./css/ResultsPage.module.css";

export function ResultsOverview({
  onOpenTab,
}: {
  onOpenTab: (tab: TabKey) => void;
}) {
  const { t } = useTranslation("app");

  return (
    <div className="mt-4 space-y-4">
      <section className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_330px]">
        <ProductCard className="p-4 sm:p-5">
          <div className="grid gap-5 lg:grid-cols-[170px_minmax(0,1fr)] lg:items-center">
            <div className="flex flex-col items-start">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
                {t("results.overview.scoreLabel", {
                  defaultValue: "Overall match score",
                })}
              </p>

              <div className="mt-3">
                <CircularScore value={85} label="Great Match" tone="rose" />
              </div>

              <ProductProgressBar
                value={85}
                tone="rose"
                className="mt-4 w-full max-w-[150px]"
              />
            </div>

            <div className="text-start">
              <h2 className="text-[21px] font-extrabold tracking-[-0.03em] text-[#121827] [html[data-theme='dark']_&]:text-white">
                {t("results.overview.title", {
                  defaultValue: "You are a strong match for this role.",
                })}
              </h2>

              <p className="mt-2 max-w-[700px] text-[13px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
                {t("results.overview.description", {
                  defaultValue:
                    "Your CV already matches the role well. The biggest gains now come from adding missing skills, improving keyword coverage, and making achievements more measurable.",
                })}
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <MetaItem
                  icon={ResultsTargetIcon}
                  label="Role"
                  value="Frontend Developer"
                />
                <MetaItem
                  icon={ResultsShieldIcon}
                  label="Company"
                  value="Acme Inc."
                />
                <MetaItem
                  icon={ResultsFileIcon}
                  label="Date"
                  value="May 20, 2024"
                />
              </div>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Link
                  href="/improve-cv"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] bg-[#ff5f72] px-4 text-[12.5px] font-bold text-white shadow-[0_6px_14px_rgba(255,95,114,0.16)] transition hover:bg-[#d94b5f]"
                >
                  <ResultsSparklesIcon className="h-4 w-4" />
                  {t("results.overview.improveCta", {
                    defaultValue: "Improve my CV",
                  })}
                </Link>

                <ProductButton
                  variant="neutral"
                  size="md"
                  onClick={() => onOpenTab("missingKeywords")}
                >
                  {t("results.overview.keywordCta", {
                    defaultValue: "View keyword gaps",
                  })}
                  <ResultsArrowIcon className="h-4 w-4 rtl:rotate-180" />
                </ProductButton>
              </div>

              <ScoreLiftPreview onOpenTab={onOpenTab} />
            </div>
          </div>
        </ProductCard>

        <ProductCard variant="soft" className="p-4">
          <div className="flex items-start gap-3">
            <ProductIconBadge tone="rose" size="sm">
              <ResultsSparklesIcon className="h-4 w-4" />
            </ProductIconBadge>

            <div>
              <h2 className="text-[15px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
                {t("results.nextBest.title", {
                  defaultValue: "Best next action",
                })}
              </h2>

              <p className="mt-1.5 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
                {t("results.nextBest.description", {
                  defaultValue:
                    "Start with the high-impact fixes: summary rewrite, missing keywords, and measurable achievements.",
                })}
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {recommendations.slice(0, 3).map((item) => (
              <div
                key={item.title}
                className="rounded-[10px] border border-[#dde5ee] bg-white px-3 py-2 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11.5px] font-bold leading-5 text-[#121827] [html[data-theme='dark']_&]:text-white">
                    {item.title}
                  </span>

                  <ProductStatusPill
                    tone="emerald"
                    className="h-6 shrink-0 px-2 text-[10px]"
                  >
                    {item.impact}
                  </ProductStatusPill>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenTab("recommendations")}
            className="mt-4 inline-flex h-9 w-full items-center justify-center gap-2 rounded-[10px] border border-[#d8e0ea] bg-white text-[12px] font-bold text-[#121827] transition hover:border-[#ff5f72] hover:text-[#ff5f72] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
          >
            {t("results.nextBest.viewAll", {
              defaultValue: "View all recommendations",
            })}
            <ResultsArrowIcon className="h-4 w-4 rtl:rotate-180" />
          </button>
        </ProductCard>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {scoreItems.map((item) => (
          <ScoreMiniCard key={item.key} item={item} onOpenTab={onOpenTab} />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        <ListCard
          title="Strengths"
          icon={ResultsCheckIcon}
          tone="emerald"
          items={strengths}
          actionLabel="View strengths"
          onClick={() => onOpenTab("matchDetails")}
        />

        <ListCard
          title="Main gaps"
          icon={ResultsAlertIcon}
          tone="amber"
          items={gaps}
          actionLabel="View gaps"
          onClick={() => onOpenTab("matchDetails")}
        />

        <ProductCard className="p-4">
          <div className="flex items-center gap-3">
            <ProductIconBadge tone="rose">
              <ResultsSparklesIcon className="h-5 w-5" />
            </ProductIconBadge>

            <h3 className="text-[16px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
              Missing Skills
            </h3>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {missingSkills.slice(0, 7).map((skill) => (
              <span
                key={skill}
                className="rounded-[8px] border border-[#dde5ee] bg-[#fbfdff] px-2.5 py-1.5 text-[11px] font-bold text-[#121827] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
              >
                {skill}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenTab("missingSkills")}
            className="mt-4 inline-flex text-[12px] font-bold text-[#d94b5f] hover:text-[#ff5f72]"
          >
            View all missing skills
          </button>
        </ProductCard>

        <ListCard
          title="Recommendations"
          icon={ResultsShieldIcon}
          tone="rose"
          items={recommendations.slice(0, 3).map((item) => item.title)}
          actionLabel="View recommendations"
          onClick={() => onOpenTab("recommendations")}
        />
      </section>
    </div>
  );
}
function ScoreLiftPreview({ onOpenTab }: { onOpenTab: (tab: TabKey) => void }) {
  return (
    <div className="mt-5 border-t border-[#dde5ee] pt-4 [html[data-theme='dark']_&]:border-white/10">
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-[11px] border border-[#dde5ee] bg-[#fbfdff] px-3 py-3 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            Current score
          </p>

          <strong className="mt-1 block text-[20px] font-extrabold tracking-[-0.04em] text-[#121827] [html[data-theme='dark']_&]:text-white">
            85%
          </strong>
        </div>

        <div className="rounded-[11px] border border-emerald-200 bg-emerald-50 px-3 py-3 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
            After fixes
          </p>

          <strong className="mt-1 block text-[20px] font-extrabold tracking-[-0.04em] text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
            92%
          </strong>
        </div>

        <button
          type="button"
          onClick={() => onOpenTab("recommendations")}
          className="rounded-[11px] border border-[#ff5f72]/20 bg-[#fff0f2] px-3 py-3 text-start transition hover:border-[#ff5f72]/40 [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10"
        >
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
            Potential lift
          </p>

          <span className="mt-1 flex items-center justify-between gap-2">
            <strong className="text-[20px] font-extrabold tracking-[-0.04em] text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
              +7%
            </strong>

            <ResultsArrowIcon className="h-4 w-4 text-[#d94b5f] rtl:rotate-180 [html[data-theme='dark']_&]:text-[#ff9aa5]" />
          </span>
        </button>
      </div>
    </div>
  );
}
function MetaItem({
  icon: Icon,
  label,
  value,
}: {
  icon: IconComponent;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[10px] border border-[#dde5ee] bg-[#fbfdff] px-3 py-2 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
      <div className="flex items-center gap-2 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
        <Icon className="h-4 w-4" />
        <span className="text-[11px] font-bold">{label}</span>
      </div>

      <strong className="mt-1 block truncate text-[12px] text-[#121827] [html[data-theme='dark']_&]:text-white">
        {value}
      </strong>
    </div>
  );
}

function ScoreMiniCard({
  item,
  onOpenTab,
}: {
  item: {
    title: string;
    score: number;
    status: string;
    description: string;
    tone: ScoreTone;
  };
  onOpenTab: (tab: TabKey) => void;
}) {
  return (
    <ProductCard as="article" className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[14px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            {item.title}
          </h3>

          <p className="mt-1 text-[11.5px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {item.description}
          </p>
        </div>

        <CircularScore value={item.score} tone={item.tone} small />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <ProductStatusPill
          tone={
            item.tone === "emerald"
              ? "emerald"
              : item.tone === "amber"
                ? "amber"
                : "rose"
          }
          className="h-7 px-2.5 text-[10.5px]"
        >
          {item.status}
        </ProductStatusPill>

        <button
          type="button"
          onClick={() => onOpenTab("matchDetails")}
          className="inline-flex items-center gap-1 text-[12px] font-bold text-[#d94b5f] hover:text-[#ff5f72]"
        >
          Details
          <ResultsArrowIcon className="h-4 w-4 rtl:rotate-180" />
        </button>
      </div>
    </ProductCard>
  );
}

function ListCard({
  title,
  icon: Icon,
  tone,
  items,
  actionLabel,
  onClick,
}: {
  title: string;
  icon: IconComponent;
  tone: "rose" | "emerald" | "amber";
  items: string[];
  actionLabel: string;
  onClick: () => void;
}) {
  return (
    <ProductCard className="p-4">
      <div className="flex items-center gap-3">
        <ProductIconBadge tone={tone}>
          <Icon className="h-5 w-5" />
        </ProductIconBadge>

        <h3 className="text-[16px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
          {title}
        </h3>
      </div>

      <ul className="mt-4 space-y-2">
        {items.slice(0, 5).map((item) => (
          <li
            key={item}
            className="flex gap-2 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5f72]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onClick}
        className="mt-4 inline-flex text-[12px] font-bold text-[#d94b5f] hover:text-[#ff5f72]"
      >
        {actionLabel}
      </button>
    </ProductCard>
  );
}

function CircularScore({
  value,
  tone,
  label,
  small = false,
}: {
  value: number;
  tone: ScoreTone;
  label?: string;
  small?: boolean;
}) {
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (value / 100) * circumference;

  return (
    <div
      className={`${styles.circularScore} ${
        small ? styles.smallScore : styles.largeScore
      } ${styles[tone]}`}
      style={
        {
          "--score-dasharray": `${circumference}`,
          "--score-dashoffset": `${dashOffset}`,
        } as CSSProperties
      }
    >
      <svg className={styles.scoreSvg} viewBox="0 0 120 120" aria-hidden="true">
        <circle className={styles.scoreTrack} cx="60" cy="60" r={radius} />
        <circle className={styles.scoreValue} cx="60" cy="60" r={radius} />
      </svg>

      <div className={styles.scoreContent}>
        <strong>{value}%</strong>
        {label ? <span>{label}</span> : null}
      </div>
    </div>
  );
}
