"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { heroBars, missingSkills, trustNotes } from "./data";
import { HomeIcon } from "./HomeIcons";
import type { TranslatedText } from "./types";

export function HomeHero() {
  const { t } = useTranslation("app");

  return (
    <section className="relative overflow-hidden border-b border-[var(--home-border)] bg-[var(--home-bg)] text-[var(--home-text)]">
      <BackgroundDecor />

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-9 px-5 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-12 xl:gap-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--home-border)] bg-[var(--home-card)] px-4 py-2 text-sm font-bold text-[var(--home-accent-strong)] shadow-[var(--home-shadow)]">
            <HomeIcon name="spark" className="h-4 w-4" />
            {t("home.hero.eyebrow", {
              defaultValue: "AI-powered CV/JD matching",
            })}
          </div>

          <h1 className="mt-6 max-w-3xl text-balance text-[36px] font-black leading-[1.03] tracking-[-0.055em] text-[var(--home-text)] sm:text-5xl lg:text-[56px]">
            {t("home.hero.titleStart", { defaultValue: "Know if your" })}{" "}
            <span className="text-[var(--home-accent)]">
              {t("home.hero.titleHighlight", { defaultValue: "CV matches" })}
            </span>{" "}
            {t("home.hero.titleEnd", {
              defaultValue: "the job before you apply",
            })}
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-8 text-[var(--home-muted)] sm:text-[17px]">
            {t("home.hero.description", {
              defaultValue:
                "Upload your CV, paste a job description, and get a clear match score, missing skills, keyword gaps, and practical next steps to improve your CV.",
            })}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/analyze"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--home-accent)] px-6 text-sm font-black text-white shadow-[0_16px_34px_rgba(255,95,114,0.22)] transition hover:bg-[var(--home-accent-strong)]"
            >
              {t("home.hero.primaryCta", { defaultValue: "Analyze my CV" })}
              <HomeIcon name="spark" className="ms-2 h-4 w-4" />
            </Link>

            <Link
              href="/results"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[var(--home-border)] bg-[var(--home-card)] px-6 text-sm font-black text-[var(--home-text)] shadow-[var(--home-shadow)] transition hover:border-[var(--home-accent)] hover:text-[var(--home-accent-strong)]"
            >
              {t("home.hero.secondaryCta", {
                defaultValue: "View sample report",
              })}
              <HomeIcon name="doc" className="ms-2 h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            {trustNotes.map((item) => (
              <TrustNote key={item.key} item={item} />
            ))}
          </div>
        </div>

        <HeroProductPreview />
      </div>
    </section>
  );
}

function TrustNote({ item }: { item: TranslatedText }) {
  const { t } = useTranslation("app");

  return (
    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--home-muted)]">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--home-border)] bg-[var(--home-card)] text-[var(--home-accent)] shadow-sm">
        <HomeIcon name="check" className="h-3.5 w-3.5" />
      </span>
      {t(item.key, { defaultValue: item.defaultValue })}
    </div>
  );
}

function BackgroundDecor() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_8%,rgba(255,95,114,0.13),transparent_34%),radial-gradient(circle_at_86%_12%,rgba(255,123,134,0.12),transparent_31%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,95,114,0.13)_1px,transparent_0)] opacity-60 [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--home-bg)]" />
    </>
  );
}

function HeroProductPreview() {
  const { t } = useTranslation("app");

  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[28px] bg-[var(--home-accent)]/10 blur-3xl" />

      <div className="relative rounded-[22px] border border-[var(--home-border)] bg-[var(--home-card)] p-4 shadow-[var(--home-shadow-strong)]">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black text-[var(--home-text)]">
              {t("home.hero.preview.title", {
                defaultValue: "Analysis preview",
              })}
            </p>
            <p className="mt-1 text-xs font-semibold text-[var(--home-soft-muted)]">
              {t("home.hero.preview.subtitle", {
                defaultValue: "Software Engineer application",
              })}
            </p>
          </div>

          <span className="rounded-full bg-[var(--home-card-soft)] px-3 py-1.5 text-xs font-bold text-[var(--home-muted)]">
            {t("home.hero.preview.badge", { defaultValue: "Sample report" })}
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="grid gap-4">
            <UploadStatusCard
              icon="pdf"
              subtitle={t("home.hero.preview.cvFile", {
                defaultValue: "Alex_Johnson_CV.pdf",
              })}
              title={t("home.hero.preview.cvUploaded", {
                defaultValue: "CV uploaded",
              })}
            />

            <UploadStatusCard
              icon="doc"
              subtitle={t("home.hero.preview.role", {
                defaultValue: "Senior Frontend Developer",
              })}
              title={t("home.hero.preview.jdAdded", {
                defaultValue: "Job description added",
              })}
            />

            <Link
              href="/analyze"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--home-accent)] text-sm font-black text-white shadow-[0_14px_30px_rgba(255,95,114,0.2)] transition hover:bg-[var(--home-accent-strong)]"
            >
              {t("home.hero.preview.analyzeNow", {
                defaultValue: "Analyze Now",
              })}
            </Link>
          </div>

          <div className="rounded-[20px] border border-[var(--home-border)] bg-[var(--home-card-soft)] p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[var(--home-muted)]">
                  {t("home.hero.preview.matchScore", {
                    defaultValue: "Match Score",
                  })}
                </p>
                <strong className="mt-2 block text-5xl font-black tracking-[-0.08em] text-[var(--home-accent)]">
                  82%
                </strong>
                <p className="mt-2 text-sm font-bold text-emerald-600 dark:text-emerald-300">
                  {t("home.hero.preview.greatMatch", {
                    defaultValue: "Great match",
                  })}
                </p>
              </div>

              <ScoreRing value={82} />
            </div>

            <div className="mt-6 grid gap-4">
              {heroBars.map((bar) => (
                <ScoreBar key={bar.key} item={bar} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[20px] border border-[var(--home-border)] bg-[var(--home-card)] p-4">
            <p className="text-sm font-black text-[var(--home-text)]">
              {t("home.hero.preview.missingKeywords", {
                defaultValue: "Missing keywords",
              })}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {missingSkills.slice(0, 4).map((skill) => (
                <span
                  key={skill.key}
                  className="rounded-full border border-[var(--home-accent)]/30 bg-[var(--home-accent-card)] px-3 py-1.5 text-xs font-bold text-[var(--home-muted)]"
                >
                  {t(skill.key, { defaultValue: skill.defaultValue })}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] border border-[var(--home-accent)]/30 bg-[var(--home-accent-card)] p-4">
            <p className="text-sm font-black text-[var(--home-text)]">
              {t("home.hero.preview.recommendation", {
                defaultValue: "Recommendation",
              })}
            </p>

            <div className="mt-3 flex items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--home-card)] text-[var(--home-accent)] shadow-sm">
                <HomeIcon name="chart" className="h-5 w-5" />
              </span>

              <p className="text-sm font-semibold leading-6 text-[var(--home-muted)]">
                {t("home.hero.preview.recommendationText", {
                  defaultValue:
                    "Add missing keywords and measurable achievements.",
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UploadStatusCard({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon: "pdf" | "doc";
}) {
  return (
    <div className="flex items-center gap-4 rounded-[18px] border border-[var(--home-border)] bg-[var(--home-card)] p-4">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--home-card-soft)] text-[var(--home-accent)]">
        <HomeIcon name={icon} className="h-5 w-5" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-black text-[var(--home-text)]">
          {title}
        </p>
        <p className="mt-1 truncate text-xs font-semibold text-[var(--home-soft-muted)]">
          {subtitle}
        </p>
      </div>

      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/12 dark:text-emerald-300">
        <HomeIcon name="check" className="h-4 w-4" />
      </span>
    </div>
  );
}

function ScoreRing({ value }: { value: number }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const dash = (value / 100) * circumference;

  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          fill="none"
          r={radius}
          stroke="var(--home-border-strong)"
          strokeWidth="10"
        />
        <circle
          cx="50"
          cy="50"
          fill="none"
          r={radius}
          stroke="var(--home-accent)"
          strokeDasharray={`${dash} ${circumference - dash}`}
          strokeLinecap="round"
          strokeWidth="10"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center text-xl font-black text-[var(--home-text)]">
        {value}
      </div>
    </div>
  );
}

function ScoreBar({
  item,
}: {
  item: { key: string; defaultValue: string; value: number };
}) {
  const { t } = useTranslation("app");

  return (
    <div className="grid grid-cols-[92px_1fr_38px] items-center gap-3">
      <span className="text-sm font-bold text-[var(--home-text)]">
        {t(item.key, { defaultValue: item.defaultValue })}
      </span>

      <span className="h-2 rounded-full bg-[var(--home-border-strong)]">
        <span
          className="block h-full rounded-full bg-[var(--home-accent)]"
          style={{ width: `${item.value}%` }}
        />
      </span>

      <span className="text-end text-sm font-bold text-[var(--home-muted)]">
        {item.value}%
      </span>
    </div>
  );
}
