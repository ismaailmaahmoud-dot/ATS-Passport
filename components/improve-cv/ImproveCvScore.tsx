"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { ImproveCvIcon } from "./ImproveCvIcons";
import type { IconName } from "./types";

type ImproveCvScoreLiftCardProps = {
  currentScore: number;
  improvedScore: number;
};

export function ImproveCvScoreLiftCard({
  currentScore,
  improvedScore,
}: ImproveCvScoreLiftCardProps) {
  const { t } = useTranslation("app");
  const lift = improvedScore - currentScore;

  return (
    <ProductCard className="overflow-hidden p-3">
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
            {t("improveCv.score.summaryEyebrow", {
              defaultValue: "Improvement summary",
            })}
          </p>

          <h2 className="mt-1 text-[16px] font-extrabold tracking-[-0.025em] text-[#121827] [html[data-theme='dark']_&]:text-white">
            {t("improveCv.score.summaryTitle", {
              defaultValue: "Your CV can become more targeted for this job.",
            })}
          </h2>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-black text-emerald-700 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300">
          <span>{currentScore}%</span>
          <ImproveCvIcon name="arrowRight" className="h-3.5 w-3.5" />
          <span>{improvedScore}%</span>
          <span className="ms-1 rounded-full bg-white px-2 py-0.5 text-[#d94b5f] [html[data-theme='dark']_&]:bg-white/[0.08] [html[data-theme='dark']_&]:text-[#ff9aa5]">
            +{lift}% lift
          </span>
        </div>
      </div>

      <div className="grid items-start gap-3 lg:grid-cols-2">
        <ScoreRingCard
          label={t("improveCv.score.current", {
            defaultValue: "Current match",
          })}
          caption={t("improveCv.score.currentCaption", {
            defaultValue: "Uploaded CV before edits",
          })}
          score={currentScore}
          tone="rose"
          note={t("improveCv.score.currentNote", {
            defaultValue: "Current CV strength",
          })}
          badge="Current"
        />

        <ScoreRingCard
          label={t("improveCv.score.preview", {
            defaultValue: "After improvements",
          })}
          caption={t("improveCv.score.previewCaption", {
            defaultValue: "Estimated score after safe edits",
          })}
          score={improvedScore}
          tone="emerald"
          note={t("improveCv.score.previewNote", {
            defaultValue: "Projected match score",
          })}
          badge={`+${lift}% lift`}
          highlight
        />
      </div>
    </ProductCard>
  );
}

function ScoreRingCard({
  label,
  caption,
  score,
  tone,
  note,
  badge,
  highlight = false,
}: {
  label: string;
  caption: string;
  score: number;
  tone: "rose" | "emerald";
  note: string;
  badge: string;
  highlight?: boolean;
}) {
  const isEmerald = tone === "emerald";

  return (
    <div
      className={`relative rounded-[15px] border p-3 ${
        highlight
          ? "border-emerald-200 bg-[linear-gradient(135deg,#f4fff9_0%,#ffffff_62%,#f8fffc_100%)] shadow-[0_8px_20px_rgba(5,150,105,0.055)] [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-[linear-gradient(135deg,rgba(16,185,129,0.12)_0%,rgba(255,255,255,0.03)_65%,rgba(255,255,255,0.02)_100%)]"
          : "border-[#dde5ee] bg-[linear-gradient(135deg,#fff8f9_0%,#ffffff_60%,#fbfdff_100%)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-[linear-gradient(135deg,rgba(255,95,114,0.10)_0%,rgba(255,255,255,0.03)_60%,rgba(255,255,255,0.02)_100%)]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
            {label}
          </p>

          <p className="mt-0.5 line-clamp-1 text-[11.5px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {caption}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-black ${
            isEmerald
              ? "bg-emerald-50 text-emerald-700 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300"
              : "bg-[#fff0f2] text-[#d94b5f] [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]"
          }`}
        >
          {badge}
        </span>
      </div>

      <div className="mt-2.5 flex items-center justify-center gap-4">
        <ScoreRing value={score} tone={tone} />

        <div className="hidden min-w-[150px] text-start sm:block">
          <p className="text-[13px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            {note}
          </p>

          <p className="mt-0.5 text-[11px] font-semibold leading-5 text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
            {isEmerald
              ? "After safe fixes"
              : "Based on your current uploaded CV"}
          </p>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {(isEmerald
              ? ["Summary", "Keywords", "Achievements"]
              : ["Readable", "Needs keywords", "Needs numbers"]
            ).map((item) => (
              <span
                key={item}
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  isEmerald
                    ? "bg-emerald-50 text-emerald-700 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300"
                    : "bg-[#fff0f2] text-[#d94b5f] [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]"
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreRing({
  value,
  tone,
}: {
  value: number;
  tone: "rose" | "emerald";
}) {
  const size = 108;
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (value / 100) * circumference;
  const dashOffset = circumference - progress;

  const stroke = tone === "emerald" ? "#059669" : "#ff5f72";

  const glow =
    tone === "emerald"
      ? "drop-shadow(0px 5px 12px rgba(5,150,105,0.15))"
      : "drop-shadow(0px 5px 12px rgba(255,95,114,0.15))";

  return (
    <div className="relative h-[108px] w-[108px] shrink-0">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148,163,184,0.18)"
          strokeWidth={strokeWidth}
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ filter: glow }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={`text-[26px] font-extrabold leading-none tracking-[-0.05em] ${
            tone === "emerald"
              ? "text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300"
              : "text-[#121827] [html[data-theme='dark']_&]:text-white"
          }`}
        >
          {value}%
        </span>

        <span className="mt-0.5 text-[8.5px] font-black uppercase tracking-[0.12em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
          Match
        </span>
      </div>
    </div>
  );
}

export function ImproveCvContextStrip() {
  const { t } = useTranslation("app");

  return (
    <section className="grid gap-3 md:grid-cols-2">
      <MiniInfoCard
        icon="file"
        title={t("improveCv.context.cvTitle", {
          defaultValue: "CV under review",
        })}
        primary="Alex_Johnson_CV.pdf"
        secondary={t("improveCv.context.cvMeta", {
          defaultValue: "Uploaded just now",
        })}
        action={t("improveCv.context.replace", { defaultValue: "Replace" })}
        href="/analyze"
      />

      <MiniInfoCard
        icon="target"
        title={t("improveCv.context.jobTitle", {
          defaultValue: "Target job",
        })}
        primary={t("improveCv.context.jobRole", {
          defaultValue: "Product Manager",
        })}
        secondary={t("improveCv.context.jobMeta", {
          defaultValue: "TechNova Solutions · Full-time",
        })}
        action={t("improveCv.context.edit", { defaultValue: "Edit" })}
        href="/analyze"
      />
    </section>
  );
}

function MiniInfoCard({
  icon,
  title,
  primary,
  secondary,
  action,
  href,
}: {
  icon: IconName;
  title: string;
  primary: string;
  secondary: string;
  action: string;
  href: string;
}) {
  return (
    <ProductCard as="article" className="p-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <ProductIconBadge tone="rose" size="md">
            <ImproveCvIcon name={icon} className="h-[17px] w-[17px]" />
          </ProductIconBadge>

          <div className="min-w-0">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#526078] [html[data-theme='dark']_&]:text-white/58">
              {title}
            </p>

            <p className="mt-1 truncate text-[13px] font-bold text-[#121827] [html[data-theme='dark']_&]:text-white">
              {primary}
            </p>

            <p className="mt-0.5 text-[12px] font-semibold text-[#526078] [html[data-theme='dark']_&]:text-white/58">
              {secondary}
            </p>
          </div>
        </div>

        <Link
          href={href}
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-[9px] border border-[#d8e0ea] bg-white px-3 text-[12px] font-bold text-[#121827] transition hover:border-[#ff5f72]/45 hover:bg-[#f8fafc] hover:text-[#d94b5f] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
        >
          {action}
        </Link>
      </div>
    </ProductCard>
  );
}
