"use client";

import { useTranslation } from "react-i18next";
import { improvementItems } from "../data";
import { HomeIcon } from "../HomeIcons";
import { SectionHeader } from "./SectionHeader";

export function ImproveSection() {
  const { t } = useTranslation("app");

  return (
    <section
      id="improve-cv"
      className="bg-[var(--home-section-bg)] px-5 py-8 text-[var(--home-text)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
        <BeforeAfterCard />

        <div>
          <SectionHeader
            align="start"
            eyebrow={t("home.improve.eyebrow", {
              defaultValue: "CV improvement",
            })}
            title={t("home.improve.title", {
              defaultValue: "Turn analysis into a better CV",
            })}
            description={t("home.improve.description", {
              defaultValue:
                "The user does not only need a score. They need practical edits that help their CV become stronger for the specific job.",
            })}
          />

          <div className="mt-7 grid gap-4">
            {improvementItems.map((item) => (
              <div
                key={item.key}
                className="flex gap-3 rounded-[18px] border border-[color:var(--home-border)] bg-[var(--home-card)] p-4 shadow-[var(--home-shadow)]"
              >
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--home-accent-soft)] text-[var(--home-accent)]">
                  <HomeIcon name="check" className="h-3.5 w-3.5" />
                </span>

                <p className="text-sm font-semibold leading-6 text-[var(--home-muted)]">
                  {t(item.key, { defaultValue: item.defaultValue })}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BeforeAfterCard() {
  const { t } = useTranslation("app");

  return (
    <div className="rounded-[24px] border border-[color:var(--home-border)] bg-[var(--home-card)] p-5 shadow-[var(--home-shadow-strong)]">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-black text-[var(--home-text)]">
            {t("home.beforeAfter.title", {
              defaultValue: "Bullet improvement",
            })}
          </p>

          <p className="mt-1 text-xs font-semibold text-[var(--home-soft-muted)]">
            {t("home.beforeAfter.subtitle", {
              defaultValue: "Example recommendation",
            })}
          </p>
        </div>

        <span className="rounded-full bg-[var(--home-accent-soft)] px-3 py-1.5 text-xs font-black text-[var(--home-accent-strong)]">
          {t("home.beforeAfter.badge", { defaultValue: "Better CV" })}
        </span>
      </div>

      <div className="grid gap-4">
        <div className="rounded-[20px] border border-[color:var(--home-border)] bg-[var(--home-card-soft)] p-5">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--home-soft-muted)]">
            {t("home.beforeAfter.before", { defaultValue: "Before" })}
          </p>

          <p className="mt-3 text-base font-semibold leading-7 text-[var(--home-muted)]">
            {t("home.beforeAfter.beforeText", {
              defaultValue: "Worked on frontend pages and fixed bugs.",
            })}
          </p>
        </div>

        <div className="rounded-[20px] border border-[rgba(255,95,114,0.28)] bg-[var(--home-accent-card)] p-5">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--home-accent-strong)]">
            {t("home.beforeAfter.after", { defaultValue: "After" })}
          </p>

          <p className="mt-3 text-base font-semibold leading-7 text-[var(--home-text)]">
            {t("home.beforeAfter.afterText", {
              defaultValue:
                "Built responsive React pages and improved application completion rate by 24% through cleaner UX and faster validation.",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
