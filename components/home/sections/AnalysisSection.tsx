"use client";

import { useTranslation } from "react-i18next";
import { analysisItems, missingSkills } from "../data";
import { HomeIcon } from "../HomeIcons";
import { SectionHeader } from "./SectionHeader";

export function AnalysisSection() {
  const { t } = useTranslation("app");

  return (
    <section
      id="analysis"
      className="relative bg-[var(--home-section-bg)] px-5 py-8 text-[var(--home-text)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeader
            align="start"
            eyebrow={t("home.analysis.eyebrow", {
              defaultValue: "Analysis report",
            })}
            title={t("home.analysis.title", {
              defaultValue: "See exactly what your CV is missing",
            })}
            description={t("home.analysis.description", {
              defaultValue:
                "The report starts simple with a match score, then lets users open deeper sections like missing skills, keyword gaps, ATS checks, and recommendations.",
            })}
          />

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {analysisItems.map((item) => (
              <div
                key={item.label.key}
                className="rounded-[18px] border border-[color:var(--home-border)] bg-[var(--home-card)] p-4 shadow-[var(--home-shadow)]"
              >
                <p className="text-sm font-semibold text-[var(--home-muted)]">
                  {t(item.label.key, { defaultValue: item.label.defaultValue })}
                </p>

                <div className="mt-2 flex items-end justify-between gap-3">
                  <strong className="text-2xl font-black tracking-[-0.04em] text-[var(--home-text)]">
                    {item.value}
                  </strong>

                  <span className="rounded-full bg-[var(--home-accent-soft)] px-2.5 py-1 text-xs font-black text-[var(--home-accent-strong)]">
                    {t(item.status.key, {
                      defaultValue: item.status.defaultValue,
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <AnalysisPreviewCard />
      </div>
    </section>
  );
}

function AnalysisPreviewCard() {
  const { t } = useTranslation("app");

  return (
    <div className="rounded-[24px] border border-[color:var(--home-border)] bg-[var(--home-card)] p-5 shadow-[var(--home-shadow-strong)]">
      <div className="flex items-center justify-between gap-4 border-b border-[color:var(--home-border)] pb-4">
        <div>
          <p className="text-sm font-black text-[var(--home-text)]">
            {t("home.report.title", { defaultValue: "Match report" })}
          </p>

          <p className="mt-1 text-xs font-semibold text-[var(--home-soft-muted)]">
            {t("home.report.subtitle", {
              defaultValue: "Frontend Developer · Updated now",
            })}
          </p>
        </div>

        <span className="rounded-full bg-[var(--home-accent-soft)] px-3 py-1.5 text-xs font-black text-[var(--home-accent-strong)]">
          {t("home.report.matchBadge", { defaultValue: "82% match" })}
        </span>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[20px] border border-[color:var(--home-border)] bg-[var(--home-card-soft)] p-4">
          <p className="text-sm font-black text-[var(--home-text)]">
            {t("home.report.strengths", { defaultValue: "Strengths" })}
          </p>

          <div className="mt-4 grid gap-3">
            {[
              ["home.report.strength.react", "React experience"],
              ["home.report.strength.ts", "TypeScript projects"],
              ["home.report.strength.api", "API integration"],
            ].map(([key, value]) => (
              <div
                key={key}
                className="flex items-center gap-3 rounded-2xl border border-[color:var(--home-border)] bg-[var(--home-card)] p-3"
              >
                <HomeIcon name="check" className="h-4 w-4 text-emerald-600" />

                <span className="text-sm font-bold text-[var(--home-muted)]">
                  {t(key, { defaultValue: value })}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[20px] border border-[color:var(--home-border)] bg-[var(--home-card-soft)] p-4">
          <p className="text-sm font-black text-[var(--home-text)]">
            {t("home.report.missingSkills", { defaultValue: "Missing skills" })}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {missingSkills.map((skill) => (
              <span
                key={skill.key}
                className="rounded-full border border-[color:var(--home-accent)]/30 bg-[var(--home-accent-card)] px-3 py-1.5 text-xs font-black text-[var(--home-muted)]"
              >
                {t(skill.key, { defaultValue: skill.defaultValue })}
              </span>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[color:var(--home-accent)]/30 bg-[var(--home-accent-card)] p-4">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--home-accent-strong)]">
              {t("home.report.nextAction", { defaultValue: "Next action" })}
            </p>

            <p className="mt-2 text-sm font-semibold leading-6 text-[var(--home-muted)]">
              {t("home.report.nextActionText", {
                defaultValue:
                  "Add SQL and testing examples inside your work experience section.",
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
